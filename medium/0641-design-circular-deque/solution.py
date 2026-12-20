class MyCircularDeque:
    """Ring buffer with a head index and a count; both ends move with wrap-around."""

    def __init__(self, k: int):
        self.buf = [0] * k
        self.head = 0  # index of the front element
        self.count = 0

    def insertFront(self, value: int) -> bool:
        if self.count == len(self.buf):
            return False
        self.head = (self.head - 1) % len(self.buf)
        self.buf[self.head] = value
        self.count += 1
        return True

    def insertLast(self, value: int) -> bool:
        if self.count == len(self.buf):
            return False
        self.buf[(self.head + self.count) % len(self.buf)] = value
        self.count += 1
        return True

    def deleteFront(self) -> bool:
        if self.count == 0:
            return False
        self.head = (self.head + 1) % len(self.buf)
        self.count -= 1
        return True

    def deleteLast(self) -> bool:
        if self.count == 0:
            return False
        self.count -= 1
        return True

    def getFront(self) -> int:
        return -1 if self.count == 0 else self.buf[self.head]

    def getRear(self) -> int:
        if self.count == 0:
            return -1
        return self.buf[(self.head + self.count - 1) % len(self.buf)]

    def isEmpty(self) -> bool:
        return self.count == 0

    def isFull(self) -> bool:
        return self.count == len(self.buf)
