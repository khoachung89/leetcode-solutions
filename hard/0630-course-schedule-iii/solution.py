import heapq
from typing import List


class Solution:
    def scheduleCourse(self, courses: List[List[int]]) -> int:
        taken: List[int] = []  # max-heap of durations (stored negated)
        time = 0
        for duration, last_day in sorted(courses, key=lambda c: c[1]):
            heapq.heappush(taken, -duration)
            time += duration
            if time > last_day:
                # Too late: drop the longest course taken so far (maybe this one).
                time += heapq.heappop(taken)
        return len(taken)
