from typing import List


class LockingTree:
    def __init__(self, parent: List[int]):
        self.parent = parent
        self.locked = [0] * len(parent)  # user id holding the lock, 0 when free
        self.children = [[] for _ in parent]
        for node in range(1, len(parent)):
            self.children[parent[node]].append(node)

    def lock(self, num: int, user: int) -> bool:
        if self.locked[num]:
            return False
        self.locked[num] = user
        return True

    def unlock(self, num: int, user: int) -> bool:
        if self.locked[num] != user:
            return False
        self.locked[num] = 0
        return True

    def upgrade(self, num: int, user: int) -> bool:
        if self.locked[num]:
            return False
        p = self.parent[num]
        while p != -1:
            if self.locked[p]:
                return False
            p = self.parent[p]
        # unlock every locked descendant; remember whether there was one
        found = False
        stack = list(self.children[num])
        while stack:
            node = stack.pop()
            if self.locked[node]:
                self.locked[node] = 0
                found = True
            stack.extend(self.children[node])
        if not found:
            return False
        self.locked[num] = user
        return True
