import heapq
from typing import List


class TaskManager:
    def __init__(self, tasks: List[List[int]]):
        self.info = {}  # taskId -> (userId, priority), the live state
        self.heap = []  # (-priority, -taskId, userId); stale entries are skipped lazily
        for userId, taskId, priority in tasks:
            self.add(userId, taskId, priority)

    def add(self, userId: int, taskId: int, priority: int) -> None:
        self.info[taskId] = (userId, priority)
        heapq.heappush(self.heap, (-priority, -taskId, userId))

    def edit(self, taskId: int, newPriority: int) -> None:
        userId = self.info[taskId][0]
        self.add(userId, taskId, newPriority)  # the old heap entry becomes stale

    def rmv(self, taskId: int) -> None:
        del self.info[taskId]

    def execTopTask(self) -> int:
        while self.heap:
            negPri, negTask, userId = heapq.heappop(self.heap)
            if self.info.get(-negTask) == (userId, -negPri):
                del self.info[-negTask]
                return userId
        return -1
