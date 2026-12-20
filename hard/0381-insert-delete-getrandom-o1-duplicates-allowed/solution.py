import random
from collections import defaultdict


class RandomizedCollection:
    def __init__(self):
        self.vals = []  # every copy of every element, in no particular order
        self.pos = defaultdict(set)  # value -> the indexes in vals that hold it

    def insert(self, val: int) -> bool:
        is_new = not self.pos[val]
        self.pos[val].add(len(self.vals))
        self.vals.append(val)
        return is_new

    def remove(self, val: int) -> bool:
        idxs = self.pos.get(val)
        if not idxs:
            return False
        i = idxs.pop()  # any copy will do
        last_i = len(self.vals) - 1
        last = self.vals[last_i]
        # Move the last element into slot i, then drop the last slot (both no-ops if i == last_i).
        self.vals[i] = last
        self.pos[last].add(i)
        self.pos[last].discard(last_i)
        self.vals.pop()
        if not idxs:
            del self.pos[val]
        return True

    def getRandom(self) -> int:
        # Each copy is one slot, so a value is picked with probability proportional to its count.
        return self.vals[random.randrange(len(self.vals))]
