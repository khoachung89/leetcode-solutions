from typing import Optional


class _Node:
    __slots__ = ("val", "next")

    def __init__(self, val: int = 0, nxt: "Optional[_Node]" = None):
        self.val = val
        self.next = nxt


class MyLinkedList:
    def __init__(self):
        self.dummy = _Node()  # sentinel before index 0, so inserting at the front is not a special case
        self.size = 0

    def _before(self, index: int) -> _Node:
        """Node just before position `index` (the sentinel for index 0)."""
        node = self.dummy
        for _ in range(index):
            node = node.next
        return node

    def get(self, index: int) -> int:
        if index < 0 or index >= self.size:
            return -1
        return self._before(index).next.val

    def addAtHead(self, val: int) -> None:
        self.addAtIndex(0, val)

    def addAtTail(self, val: int) -> None:
        self.addAtIndex(self.size, val)

    def addAtIndex(self, index: int, val: int) -> None:
        if index < 0 or index > self.size:
            return  # index == size means append; beyond that, nothing happens
        prev = self._before(index)
        prev.next = _Node(val, prev.next)
        self.size += 1

    def deleteAtIndex(self, index: int) -> None:
        if index < 0 or index >= self.size:
            return
        prev = self._before(index)
        prev.next = prev.next.next
        self.size -= 1
