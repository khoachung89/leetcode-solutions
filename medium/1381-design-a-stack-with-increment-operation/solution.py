from typing import List


class CustomStack:
    def __init__(self, maxSize: int):
        self.max_size = maxSize
        self.items: List[int] = []
        # inc[i] is a pending addition for items[0..i], handed down on pop.
        self.inc: List[int] = []

    def push(self, x: int) -> None:
        if len(self.items) < self.max_size:
            self.items.append(x)
            self.inc.append(0)

    def pop(self) -> int:
        if not self.items:
            return -1
        add = self.inc.pop()
        if self.inc:
            self.inc[-1] += add
        return self.items.pop() + add

    def increment(self, k: int, val: int) -> None:
        i = min(k, len(self.items)) - 1
        if i >= 0:
            self.inc[i] += val
