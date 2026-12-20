from structures import Iterator  # LeetCode's interface: hasNext() and next()


class PeekingIterator:
    def __init__(self, iterator: Iterator):
        # Always read one item ahead and keep it in a buffer.
        self.it = iterator
        self.has = iterator.hasNext()
        self.buffer = iterator.next() if self.has else None

    def peek(self) -> int:
        return self.buffer

    def next(self) -> int:
        value = self.buffer
        self.has = self.it.hasNext()
        self.buffer = self.it.next() if self.has else None
        return value

    def hasNext(self) -> bool:
        return self.has
