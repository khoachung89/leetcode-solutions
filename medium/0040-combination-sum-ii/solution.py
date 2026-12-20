from typing import List


class Solution:
    def combinationSum2(self, candidates: List[int], target: int) -> List[List[int]]:
        candidates = sorted(candidates)
        result, path = [], []

        def backtrack(start: int, remaining: int) -> None:
            if remaining == 0:
                result.append(path[:])
                return
            for i in range(start, len(candidates)):
                c = candidates[i]
                if c > remaining:
                    break
                # Same value already tried at this position: it would repeat a combination.
                if i > start and c == candidates[i - 1]:
                    continue
                path.append(c)
                backtrack(i + 1, remaining - c)  # each element is used at most once
                path.pop()

        backtrack(0, target)
        return result
