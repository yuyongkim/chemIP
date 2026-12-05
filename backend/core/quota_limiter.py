"""여러 창(예: 시간당·하루) 횟수 한도를 한 번에 보는 메모리 한도기. 키는 호출 쪽이 정한다(접속 주소·'global' 등).

hit([(key, limits), ...]) 는 모든 (key, limits) 가 남아 있을 때만 한 건을 모두에 기록하고 None, 하나라도 다 찼으면
기록 없이 다시 시도할 수 있을 때까지의 초를 돌려준다. limits = ((창 길이 초, 최대 건수), ...). 시계는 바꿔 넣을 수 있다.
프로세스 메모리에만 있으므로 백엔드를 다시 띄우면 비워진다.
"""
from __future__ import annotations

import math
import threading
import time
from collections import deque
from typing import Callable, Iterable

Limits = tuple[tuple[int, int], ...]


class QuotaLimiter:
    def __init__(self, clock: Callable[[], float] = time.monotonic, max_keys: int = 4096):
        self.clock = clock
        self.max_keys = max_keys
        self._events: dict[str, deque[float]] = {}
        self._lock = threading.Lock()

    def _retry_after(self, key: str, limits: Limits, now: float) -> float:
        events = self._events.get(key)
        if not events:
            return 0.0
        wait = 0.0
        for window, maximum in limits:
            inside = [t for t in events if now - t < window]
            if len(inside) >= maximum:
                wait = max(wait, inside[len(inside) - maximum] + window - now)
        return wait

    def _prune(self, now: float, horizon: float) -> None:
        for key in [k for k, ev in self._events.items() if not ev or now - ev[-1] >= horizon]:
            self._events.pop(key, None)
        while len(self._events) > self.max_keys:
            oldest = min(self._events, key=lambda k: self._events[k][-1])
            self._events.pop(oldest, None)

    def hit(self, checks: Iterable[tuple[str, Limits]]) -> int | None:
        checks = list(checks)
        now = self.clock()
        horizon = max((w for _, limits in checks for w, _ in limits), default=0)
        with self._lock:
            wait = max((self._retry_after(key, limits, now) for key, limits in checks), default=0.0)
            if wait > 0:
                return max(1, math.ceil(wait))
            for key, limits in checks:
                longest = max((w for w, _ in limits), default=0)
                events = self._events.setdefault(key, deque())
                while events and now - events[0] >= longest:
                    events.popleft()
                events.append(now)
            if len(self._events) > self.max_keys:
                self._prune(now, horizon)
        return None
