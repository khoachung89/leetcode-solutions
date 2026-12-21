from typing import List


class Solution:
    def numGoodSubarrays(self, nums: List[int], k: int) -> int:
        # all good subarrays by position
        freq = {0: 1}
        pre = 0
        total = 0
        for x in nums:
            pre = (pre + x) % k
            total += freq.get(pre, 0)
            freq[pre] = freq.get(pre, 0) + 1
        # only runs of one equal value repeat: v repeated L times appears
        # c - L + 1 times inside a block of c copies, but counts once
        i, n = 0, len(nums)
        while i < n:
            j = i
            while j < n and nums[j] == nums[i]:
                j += 1
            c, v = j - i, nums[i]
            for length in range(1, c + 1):
                if (v * length) % k == 0:
                    total -= c - length
            i = j
        return total
