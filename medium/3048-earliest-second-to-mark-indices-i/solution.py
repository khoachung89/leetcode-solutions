from typing import List


class Solution:
    def earliestSecondToMarkIndices(self, nums: List[int], changeIndices: List[int]) -> int:
        n, m = len(nums), len(changeIndices)

        def can(t: int) -> bool:
            # mark each index at its last appearance within the first t seconds
            last = [-1] * n
            for s in range(t):
                last[changeIndices[s] - 1] = s
            if min(last) < 0:
                return False
            free = 0  # seconds so far not used for marking, available for decrements
            for s in range(t):
                i = changeIndices[s] - 1
                if last[i] == s:
                    if free < nums[i]:
                        return False
                    free -= nums[i]
                else:
                    free += 1
            return True

        lo, hi = n, m + 1  # answer in [n, m], m + 1 means impossible
        while lo < hi:
            mid = (lo + hi) // 2
            if can(mid):
                hi = mid
            else:
                lo = mid + 1
        return lo if lo <= m else -1
