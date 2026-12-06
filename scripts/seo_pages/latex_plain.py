"""LaTeX formula -> readable HTML text (sub/sup tags, Unicode symbols), or None when it cannot be done safely (pure).

Only a small, known command set is converted (fractions, roots, sub/superscripts, Greek letters, common operators and
functions, spacing and font commands). Any other command (\\overline, \\stackrel, \\sqrt[n], …) makes the whole formula
fail, so a page never shows half-converted LaTeX. No math library.
"""
from __future__ import annotations

import re
from html import escape

GREEK = {
    "alpha": "α", "beta": "β", "gamma": "γ", "delta": "δ", "epsilon": "ε", "varepsilon": "ε", "zeta": "ζ", "eta": "η",
    "theta": "θ", "kappa": "κ", "lambda": "λ", "mu": "μ", "nu": "ν", "xi": "ξ", "pi": "π", "rho": "ρ", "sigma": "σ",
    "tau": "τ", "phi": "φ", "varphi": "φ", "chi": "χ", "psi": "ψ", "omega": "ω",
    "Gamma": "Γ", "Delta": "Δ", "Theta": "Θ", "Lambda": "Λ", "Sigma": "Σ", "Phi": "Φ", "Psi": "Ψ", "Omega": "Ω",
}
SYMBOLS = {"times": "×", "cdot": "·", "pm": "±", "le": "≤", "leq": "≤", "ge": "≥", "geq": "≥", "approx": "≈",
           "neq": "≠", "sum": "Σ", "prod": "Π", "infty": "∞", "rightarrow": "→", "circ": "°", "triangle": "Δ",
           "partial": "∂", "lbrack": "[", "rbrack": "]", "{": "{", "}": "}", "%": "%", "_": "_"}
FUNCS = {"ln", "log", "exp", "sin", "cos", "tan", "max", "min"}
SIZING = {"left", "right", "big", "Big", "bigg", "Bigg", "bigl", "bigr", "Bigl", "Bigr", "biggl", "biggr",
          "displaystyle", "textstyle", "cal", "rm", "it", "bf"}
SPACING = {",", ";", ":", "!", " ", "quad", "qquad"}
STYLE_ARG = {"mathrm", "mathit", "mathbf", "boldsymbol", "mathcal", "text", "textrm", "operatorname"}
_TOKEN = re.compile(r"\\[A-Za-z]+|\\.|.", re.S)
_OPS = re.compile(r"[+\-−×·/=±]")


class _Fail(Exception):
    pass


class _P:
    def __init__(self, src: str) -> None:
        self.t = _TOKEN.findall(src)
        self.i = 0

    def peek(self):
        return self.t[self.i] if self.i < len(self.t) else None

    def take(self):
        tok = self.peek()
        self.i += 1
        return tok

    def seq(self, stop: str | None = None) -> str:
        out = []
        while True:
            tok = self.peek()
            if tok is None:
                if stop:
                    raise _Fail("unclosed group")
                return "".join(out)
            if tok == stop:
                self.take()
                return "".join(out)
            if tok == "}":
                raise _Fail("stray }")
            out.append(self.atom(script=True))

    def arg(self) -> str:
        """One argument: a {group} or a single token."""
        while self.peek() is not None and (self.peek().isspace() or self.peek() == "~"):
            self.take()
        if self.peek() == "{":
            self.take()
            return self.seq("}")
        if self.peek() is None:
            raise _Fail("missing argument")
        return self.atom(script=False)

    def atom(self, script: bool) -> str:
        tok = self.take()
        if tok == "{":
            html = self.seq("}")
        elif tok.isspace() or tok == "~":
            html = ""
        elif tok in "^_":
            raise _Fail("script without base")
        elif tok.startswith("\\"):
            html = self.command(tok[1:])
        elif tok == "-":
            html = "−"
        else:
            html = escape(tok)
        while script and self.peek() in ("^", "_"):
            tag = "sup" if self.take() == "^" else "sub"
            inner = self.arg()
            if not plain(inner).strip():
                raise _Fail("empty script")
            html += f"<{tag}>{inner}</{tag}>"
        return html

    def command(self, name: str) -> str:
        if name in SPACING or name in SIZING:
            return ""
        if name in GREEK:
            return GREEK[name]
        if name in SYMBOLS:
            return escape(SYMBOLS[name])
        if name in FUNCS:
            return "\x00" + name   # space before a function name ("V ln(…)", "2 log₁₀"), removed at the start
        if name in STYLE_ARG:
            return self.arg()
        if name == "frac":
            return "\x01" + f"{_wrap(self.arg())}/{_wrap(self.arg())}" + "\x02"  # marks: _fn_args
        if name == "sqrt":
            if self.peek() == "[":
                raise _Fail("nth root")
            return "√" + _wrap(self.arg())
        raise _Fail(name)


def plain(html: str) -> str:
    return re.sub(r"</?su[bp]>", "", html)


def _wrap(html: str) -> str:
    """Brackets round a fraction part or root body with an operator in it or a product of several symbols
    ("ρ/(2πl)", "(ΔH<sub>V</sub>A)/v<sub>fg</sub>", not "ρ/2πl"); single symbols and plain numbers stay bare."""
    p = plain(html)
    base = re.sub(r"<(su[bp])>.*?</\1>|[\x01\x02]", "", html)  # the symbols without their indices: "v<sub>fg</sub>" -> v
    several = len(base) > 1 and not re.fullmatch(r"[0-9.]+", p)
    if not _OPS.search(p) and " " not in p.strip() and not several:
        return html
    if p.startswith("(") and p.endswith(")") and p.count("(") == 1:
        return html
    return f"({html})"


def _fn_args(html: str) -> str:
    """A fraction right after a function name gets brackets ("ln(2l/r)", not "ln2l/r"); other fraction marks go."""
    out, stack = [], []
    for ch in html:
        if ch == "\x01":
            before = re.sub(r"<sub>[^<]*</sub>$", "", "".join(out))
            stack.append(any(before.endswith(f) for f in FUNCS))
            out.append("(" if stack[-1] else "")
        elif ch == "\x02":
            out.append(")" if stack and stack.pop() else "")
        else:
            out.append(ch)
    return "".join(out)


def to_html(latex: str) -> str | None:
    """Readable HTML for a LaTeX formula, or None when any part is outside the known command set."""
    try:
        html = _P(latex or "").seq()
    except (_Fail, RecursionError):
        return None
    html = _fn_args(re.sub(r"\s+", "", html)).replace("\x00", " ")
    html = re.sub(r"\s*=\s*", " = ", html)
    html = re.sub(r"(^|[(/+−×·√]) +", r"\1", html).strip()
    return html or None
