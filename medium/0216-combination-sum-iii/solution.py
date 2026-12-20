from typing import List


class Solution:
    def combinationSum3(self, k: int, n: int) -> List[List[int]]:
        result = []
        path = []

        def backtrack(start: int, remaining: int) -> None:
            if len(path) == k:
                if remaining == 0:
                    result.append(path[:])
                return
            for d in range(start, 10):
                if d > remaining:
                    break  # digits only grow from here, so the sum is already too big
                path.append(d)
                backtrack(d + 1, remaining - d)
                path.pop()

        backtrack(1, n)
        return result
