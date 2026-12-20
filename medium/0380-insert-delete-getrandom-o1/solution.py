import random


class RandomizedSet:
    def __init__(self):
        self.vals = []  # the elements, in no particular order
        self.pos = {}  # value -> its index in vals

    def insert(self, val: int) -> bool:
        if val in self.pos:
            return False
        self.pos[val] = len(self.vals)
        self.vals.append(val)
        return True

    def remove(self, val: int) -> bool:
        if val not in self.pos:
            return False
        i = self.pos.pop(val)
        last = self.vals.pop()  # removing from the end is O(1) ...
        if i < len(self.vals):  # ... so move the last element into the hole
            self.vals[i] = last
            self.pos[last] = i
        return True

    def getRandom(self) -> int:
        return self.vals[random.randrange(len(self.vals))]
