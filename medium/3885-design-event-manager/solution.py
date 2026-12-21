import heapq
from typing import List


class EventManager:
    def __init__(self, events: List[List[int]]):
        self.priority = {}  # active event id -> current priority
        self.heap = []  # (-priority, id); entries may be stale
        for event_id, pr in events:
            self.priority[event_id] = pr
            self.heap.append((-pr, event_id))
        heapq.heapify(self.heap)

    def updatePriority(self, eventId: int, newPriority: int) -> None:
        # push a fresh entry; the old one becomes stale and is skipped later
        self.priority[eventId] = newPriority
        heapq.heappush(self.heap, (-newPriority, eventId))

    def pollHighest(self) -> int:
        while self.heap:
            neg, event_id = heapq.heappop(self.heap)
            if self.priority.get(event_id) == -neg:
                del self.priority[event_id]
                return event_id
        return -1
