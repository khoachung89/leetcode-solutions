from collections import deque
from typing import List


class Solution:
    def minimumOperations(self, nums: List[int], start: int, goal: int) -> int:
        seen = [False] * 1001
        seen[start] = True
        queue = deque([start])
        steps = 0
        while queue:
            steps += 1
            for _ in range(len(queue)):
                x = queue.popleft()
                for num in nums:
                    for y in (x + num, x - num, x ^ num):
                        if y == goal:
                            return steps
                        if 0 <= y <= 1000 and not seen[y]:
                            seen[y] = True
                            queue.append(y)
        return -1
