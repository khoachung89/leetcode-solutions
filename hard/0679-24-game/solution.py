from typing import List


class Solution:
    def judgePoint24(self, cards: List[int]) -> bool:
        EPS = 1e-6

        def solve(nums: List[float]) -> bool:
            if len(nums) == 1:
                return abs(nums[0] - 24) < EPS
            # Pick any two numbers, replace them by one result, recurse on the shorter list.
            for i in range(len(nums)):
                for j in range(i + 1, len(nums)):
                    a, b = nums[i], nums[j]
                    rest = [nums[k] for k in range(len(nums)) if k != i and k != j]
                    results = [a + b, a - b, b - a, a * b]
                    if abs(b) > EPS:
                        results.append(a / b)
                    if abs(a) > EPS:
                        results.append(b / a)
                    for r in results:
                        if solve(rest + [r]):
                            return True
            return False

        return solve([float(c) for c in cards])
