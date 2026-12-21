from typing import List


class Solution:
    def minOperations(self, nums: List[int]) -> int:
        top = max(nums)
        # spf[v] = smallest prime factor of v (spf[1] = 1).
        spf = list(range(top + 1))
        i = 2
        while i * i <= top:
            if spf[i] == i:
                for j in range(i * i, top + 1, i):
                    if spf[j] == j:
                        spf[j] = i
            i += 1
        ops = 0
        for i in range(len(nums) - 2, -1, -1):
            if nums[i] > nums[i + 1]:
                # One operation turns v into v / (largest proper divisor) = spf[v].
                nums[i] = spf[nums[i]]
                if nums[i] > nums[i + 1]:
                    return -1
                ops += 1
        return ops
