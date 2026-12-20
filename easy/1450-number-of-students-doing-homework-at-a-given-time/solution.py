from typing import List


class Solution:
    def busyStudent(self, startTime: List[int], endTime: List[int], queryTime: int) -> int:
        # A student is busy when the query time falls inside their closed interval.
        return sum(1 for s, e in zip(startTime, endTime) if s <= queryTime <= e)
