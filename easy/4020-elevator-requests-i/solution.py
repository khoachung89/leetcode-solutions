from typing import List


class Solution:
    def elevatorRequests(self, n: int, requests: List[int]) -> int:
        total, floor = 0, 0
        for r in requests:
            total += abs(r - floor)
            floor = r
        return total
