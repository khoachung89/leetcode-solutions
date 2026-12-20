from collections import deque


class MKAverage:
    MAXV = 100_000  # values are 1..1e5

    def __init__(self, m: int, k: int):
        self.m = m
        self.k = k
        self.window = deque()
        # Two Fenwick trees indexed by value: how many window elements have each value, and their sum.
        self.cnt = [0] * (self.MAXV + 1)
        self.tot = [0] * (self.MAXV + 1)
        self.log = 1 << (self.MAXV.bit_length() - 1)

    def _update(self, v: int, c: int) -> None:
        i = v
        while i <= self.MAXV:
            self.cnt[i] += c
            self.tot[i] += c * v
            i += i & -i

    def _smallest_sum(self, t: int) -> int:
        # Sum of the t smallest window elements: walk down the Fenwick tree to the
        # largest value prefix holding fewer than t elements, then add copies of the next value.
        pos, total = 0, 0
        step = self.log
        while step:
            nxt = pos + step
            if nxt <= self.MAXV and self.cnt[nxt] < t:
                pos = nxt
                t -= self.cnt[nxt]
                total += self.tot[nxt]
            step >>= 1
        return total + t * (pos + 1)

    def addElement(self, num: int) -> None:
        self.window.append(num)
        self._update(num, 1)
        if len(self.window) > self.m:
            self._update(self.window.popleft(), -1)

    def calculateMKAverage(self) -> int:
        if len(self.window) < self.m:
            return -1
        middle = self._smallest_sum(self.m - self.k) - self._smallest_sum(self.k)
        return middle // (self.m - 2 * self.k)
