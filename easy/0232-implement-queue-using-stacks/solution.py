class MyQueue:
    def __init__(self):
        self.inbox = []  # new items are pushed here
        self.outbox = []  # items waiting to leave, oldest on top

    def push(self, x: int) -> None:
        self.inbox.append(x)

    def _shift(self) -> None:
        # Only refill when the outbox is empty, so every item is moved at most once.
        if not self.outbox:
            while self.inbox:
                self.outbox.append(self.inbox.pop())

    def pop(self) -> int:
        self._shift()
        return self.outbox.pop()

    def peek(self) -> int:
        self._shift()
        return self.outbox[-1]

    def empty(self) -> bool:
        return not self.inbox and not self.outbox
