from typing import List


class OrderedStream:
    def __init__(self, n: int):
        self.slots = [None] * (n + 1)  # 1-based; slots[0] unused
        self.ptr = 1

    def insert(self, idKey: int, value: str) -> List[str]:
        self.slots[idKey] = value
        chunk = []
        while self.ptr < len(self.slots) and self.slots[self.ptr] is not None:
            chunk.append(self.slots[self.ptr])
            self.ptr += 1
        return chunk
