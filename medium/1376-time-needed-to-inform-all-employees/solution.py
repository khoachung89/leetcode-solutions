from typing import List


class Solution:
    def numOfMinutes(self, n: int, headID: int, manager: List[int], informTime: List[int]) -> int:
        children = [[] for _ in range(n)]
        for emp, boss in enumerate(manager):
            if boss != -1:
                children[boss].append(emp)
        # Iterative DFS carrying the moment each employee hears the news.
        best = 0
        stack = [(headID, 0)]
        while stack:
            emp, time = stack.pop()
            best = max(best, time)
            for child in children[emp]:
                stack.append((child, time + informTime[emp]))
        return best
