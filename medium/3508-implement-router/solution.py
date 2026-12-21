from bisect import bisect_left, bisect_right
from collections import deque
from typing import List


class Router:
    def __init__(self, memoryLimit: int):
        self.limit = memoryLimit
        self.queue = deque()   # packets in arrival order
        self.seen = set()      # (source, destination, timestamp) currently stored
        self.times = {}        # destination -> list of timestamps (append only)
        self.head = {}         # destination -> index of its first stored timestamp

    def _pop_oldest(self):
        packet = self.queue.popleft()
        self.seen.discard(packet)
        self.head[packet[1]] += 1  # FIFO per destination too
        return packet

    def addPacket(self, source: int, destination: int, timestamp: int) -> bool:
        key = (source, destination, timestamp)
        if key in self.seen:
            return False
        if len(self.queue) == self.limit:
            self._pop_oldest()
        self.queue.append(key)
        self.seen.add(key)
        if destination not in self.times:
            self.times[destination] = []
            self.head[destination] = 0
        self.times[destination].append(timestamp)
        return True

    def forwardPacket(self) -> List[int]:
        if not self.queue:
            return []
        return list(self._pop_oldest())

    def getCount(self, destination: int, startTime: int, endTime: int) -> int:
        if destination not in self.times:
            return 0
        arr = self.times[destination]
        lo = self.head[destination]
        return bisect_right(arr, endTime, lo) - bisect_left(arr, startTime, lo)
