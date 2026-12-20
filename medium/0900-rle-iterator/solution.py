from typing import List


class RLEIterator:
    def __init__(self, encoding: List[int]):
        self.enc = list(encoding)  # pairs (count, value); counts are used up in place
        self.i = 0  # index of the current pair's count

    def next(self, n: int) -> int:
        while self.i < len(self.enc):
            if self.enc[self.i] >= n:
                self.enc[self.i] -= n  # the n-th element falls inside this run
                return self.enc[self.i + 1]
            n -= self.enc[self.i]  # skip the whole run
            self.i += 2
        return -1
