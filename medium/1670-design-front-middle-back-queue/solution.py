from collections import deque


class FrontMiddleBackQueue:
    # The queue is split into two halves: left holds the first floor(n/2) items,
    # right the remaining ceil(n/2). So len(right) - len(left) is always 0 or 1.
    def __init__(self):
        self.left = deque()
        self.right = deque()

    def _balance(self) -> None:
        if len(self.left) > len(self.right):
            self.right.appendleft(self.left.pop())
        elif len(self.right) > len(self.left) + 1:
            self.left.append(self.right.popleft())

    def pushFront(self, val: int) -> None:
        self.left.appendleft(val)
        self._balance()

    def pushMiddle(self, val: int) -> None:
        # The new item goes to index floor(n/2): the front of right when the
        # halves are equal, otherwise the back of left.
        if len(self.left) == len(self.right):
            self.right.appendleft(val)
        else:
            self.left.append(val)

    def pushBack(self, val: int) -> None:
        self.right.append(val)
        self._balance()

    def popFront(self) -> int:
        if not self.right:
            return -1
        val = self.left.popleft() if self.left else self.right.popleft()
        self._balance()
        return val

    def popMiddle(self) -> int:
        if not self.right:
            return -1
        # The frontmost middle is at index (n-1)//2: the back of left when the
        # halves are equal (n even), otherwise the front of right.
        if len(self.left) == len(self.right):
            return self.left.pop()
        return self.right.popleft()

    def popBack(self) -> int:
        if not self.right:
            return -1
        val = self.right.pop()
        self._balance()
        return val
