from typing import List


class Solution:
    def maxScoreIndices(self, nums: List[int]) -> List[int]:
        # Score at division 0: every 1 is on the right.
        score = sum(nums)
        best = score
        result = [0]
        for i, x in enumerate(nums):
            # Moving nums[i] from the right part to the left part.
            score += 1 if x == 0 else -1
            if score > best:
                best = score
                result = [i + 1]
            elif score == best:
                result.append(i + 1)
        return result
