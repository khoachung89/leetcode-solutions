from typing import List


class Solution:
    def minSubarray(self, nums: List[int], p: int) -> int:
        need = sum(nums) % p  # the removed part must have this remainder
        if need == 0:
            return 0
        last = {0: -1}  # prefix remainder -> latest index where it occurred
        best = len(nums)
        prefix = 0
        for i, x in enumerate(nums):
            prefix = (prefix + x) % p
            want = (prefix - need) % p
            if want in last:
                best = min(best, i - last[want])
            last[prefix] = i
        return best if best < len(nums) else -1
