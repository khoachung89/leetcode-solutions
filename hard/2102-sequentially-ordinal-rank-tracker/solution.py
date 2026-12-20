import heapq
from typing import List, Tuple


class _Shown:
    """Entry of the 'shown' heap: the heap top is the WORST of the shown locations."""

    __slots__ = ("score", "name")

    def __init__(self, score: int, name: str):
        self.score = score
        self.name = name

    def __lt__(self, other: "_Shown") -> bool:
        # worse = lower score, or same score and larger name
        if self.score != other.score:
            return self.score < other.score
        return self.name > other.name


class SORTracker:
    def __init__(self):
        self.shown: List[_Shown] = []  # the best `gets` locations; top = worst of them
        self.rest: List[Tuple[int, str]] = []  # everything else as (-score, name); top = best of them

    def add(self, name: str, score: int) -> None:
        # the new location competes with the shown ones; whoever loses moves to `rest`
        worst = heapq.heappushpop(self.shown, _Shown(score, name))
        heapq.heappush(self.rest, (-worst.score, worst.name))

    def get(self) -> str:
        # the i-th best is the best location not yet among the first i - 1
        neg, name = heapq.heappop(self.rest)
        heapq.heappush(self.shown, _Shown(-neg, name))
        return name
