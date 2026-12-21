from typing import List

BITS = 31


class Solution:
    def minimumSubarrayLength(self, nums: List[int], k: int) -> int:
        cnt = [0] * BITS  # how many window elements have each bit set
        cur = 0  # OR of the window, kept in sync with cnt
        best = len(nums) + 1
        left = 0
        for right, x in enumerate(nums):
            for b in range(BITS):
                if x >> b & 1:
                    cnt[b] += 1
            cur |= x
            # shrink while the window still reaches k
            while left <= right and cur >= k:
                best = min(best, right - left + 1)
                y = nums[left]
                for b in range(BITS):
                    if y >> b & 1:
                        cnt[b] -= 1
                        if cnt[b] == 0:
                            cur &= ~(1 << b)
                left += 1
        return best if best <= len(nums) else -1
