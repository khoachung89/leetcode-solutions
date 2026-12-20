from typing import List


class Solution:
    def combine(self, n: int, k: int) -> List[List[int]]:
        result = []
        path = []

        def backtrack(start: int) -> None:
            if len(path) == k:
                result.append(path[:])
                return
            # leave enough numbers after i to fill the remaining slots
            last = n - (k - len(path)) + 1
            for i in range(start, last + 1):
                path.append(i)
                backtrack(i + 1)
                path.pop()

        backtrack(1)
        return result
