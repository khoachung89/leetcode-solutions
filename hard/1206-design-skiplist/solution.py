import random

MAX_LEVEL = 16  # 2^16 > 5 * 10^4 calls, enough levels for the expected sizes
P = 0.5


class _Node:
    __slots__ = ("val", "next")

    def __init__(self, val: int, level: int):
        self.val = val
        self.next = [None] * level  # next[i] = successor on level i


class Skiplist:
    def __init__(self):
        self.head = _Node(-1, MAX_LEVEL)
        self.level = 1  # number of levels currently in use

    def _predecessors(self, target: int):
        """For every level, the last node whose value is < target."""
        update = [self.head] * MAX_LEVEL
        cur = self.head
        for i in range(self.level - 1, -1, -1):
            while cur.next[i] is not None and cur.next[i].val < target:
                cur = cur.next[i]
            update[i] = cur
        return update

    def search(self, target: int) -> bool:
        cand = self._predecessors(target)[0].next[0]
        return cand is not None and cand.val == target

    def add(self, num: int) -> None:
        update = self._predecessors(num)
        lvl = 1
        while lvl < MAX_LEVEL and random.random() < P:
            lvl += 1
        if lvl > self.level:
            self.level = lvl  # levels above the old top start from head (already in update)
        node = _Node(num, lvl)
        for i in range(lvl):
            node.next[i] = update[i].next[i]
            update[i].next[i] = node

    def erase(self, num: int) -> bool:
        update = self._predecessors(num)
        node = update[0].next[0]
        if node is None or node.val != num:
            return False
        for i in range(len(node.next)):
            if update[i].next[i] is node:
                update[i].next[i] = node.next[i]
        while self.level > 1 and self.head.next[self.level - 1] is None:
            self.level -= 1
        return True
