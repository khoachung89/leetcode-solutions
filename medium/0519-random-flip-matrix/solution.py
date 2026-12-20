import random
from typing import List


class Solution:
    def __init__(self, m: int, n: int):
        self.m, self.n = m, n
        self.total = m * n
        self.reset()

    def flip(self) -> List[int]:
        # Cells are numbered 0 .. m*n-1. Think of an array a[] of the free cells whose first `left`
        # entries are the candidates; a[k] is k unless moved, and only moved entries are stored.
        k = random.randrange(self.left)
        self.left -= 1
        cell = self.moved.get(k, k)
        # Fisher-Yates step: the last candidate takes slot k, so the chosen cell drops out.
        self.moved[k] = self.moved.get(self.left, self.left)
        self.moved.pop(self.left, None)  # slot `left` is no longer a candidate
        return [cell // self.n, cell % self.n]

    def reset(self) -> None:
        self.left = self.total
        self.moved = {}
