from bisect import bisect_left, bisect_right
from collections import defaultdict
from typing import List


class MajorityChecker:
    def __init__(self, arr: List[int]):
        self.n = len(arr)
        self.arr = arr
        # Sorted positions of every value, to count occurrences in a range.
        self.pos = defaultdict(list)
        for i, v in enumerate(arr):
            self.pos[v].append(i)
        # Segment tree of Boyer-Moore pairs (candidate, surplus count).
        self.tree = [(0, 0)] * (4 * self.n)
        self._build(1, 0, self.n - 1)

    @staticmethod
    def _merge(a, b):
        if a[0] == b[0]:
            return (a[0], a[1] + b[1])
        if a[1] >= b[1]:
            return (a[0], a[1] - b[1])
        return (b[0], b[1] - a[1])

    def _build(self, node: int, lo: int, hi: int) -> None:
        if lo == hi:
            self.tree[node] = (self.arr[lo], 1)
            return
        mid = (lo + hi) // 2
        self._build(2 * node, lo, mid)
        self._build(2 * node + 1, mid + 1, hi)
        self.tree[node] = self._merge(self.tree[2 * node], self.tree[2 * node + 1])

    def _query(self, node: int, lo: int, hi: int, l: int, r: int):
        if l <= lo and hi <= r:
            return self.tree[node]
        mid = (lo + hi) // 2
        if r <= mid:
            return self._query(2 * node, lo, mid, l, r)
        if l > mid:
            return self._query(2 * node + 1, mid + 1, hi, l, r)
        return self._merge(self._query(2 * node, lo, mid, l, r),
                           self._query(2 * node + 1, mid + 1, hi, l, r))

    def query(self, left: int, right: int, threshold: int) -> int:
        cand = self._query(1, 0, self.n - 1, left, right)[0]
        p = self.pos[cand]
        # The vote only proposes a candidate; verify its real count.
        count = bisect_right(p, right) - bisect_left(p, left)
        return cand if count >= threshold else -1
