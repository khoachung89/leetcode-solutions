from collections import deque


class MyStack:
    def __init__(self):
        # One queue whose front is always the top of the stack.
        self.q = deque()

    def push(self, x: int) -> None:
        self.q.append(x)
        # Rotate the older items behind x so x comes out first.
        for _ in range(len(self.q) - 1):
            self.q.append(self.q.popleft())

    def pop(self) -> int:
        return self.q.popleft()

    def top(self) -> int:
        return self.q[0]

    def empty(self) -> bool:
        return not self.q
