from typing import List


class Solution:
    def combinationSum(self, candidates: List[int], target: int) -> List[List[int]]:
        candidates = sorted(candidates)
        result, path = [], []

        def backtrack(start: int, remaining: int) -> None:
            if remaining == 0:
                result.append(path[:])
                return
            for i in range(start, len(candidates)):
                c = candidates[i]
                if c > remaining:  # sorted, so every later candidate is too big as well
                    break
                path.append(c)
                backtrack(i, remaining - c)  # i, not i + 1: the same number may be reused
                path.pop()

        backtrack(0, target)
        return result
