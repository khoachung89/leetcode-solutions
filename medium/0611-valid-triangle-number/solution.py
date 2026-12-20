from typing import List


class Solution:
    def triangleNumber(self, nums: List[int]) -> int:
        a = sorted(nums)
        count = 0
        # Fix the largest side a[k]; count pairs i < j < k with a[i] + a[j] > a[k].
        for k in range(len(a) - 1, 1, -1):
            i, j = 0, k - 1
            while i < j:
                if a[i] + a[j] > a[k]:
                    count += j - i  # every i' in [i, j) also works with this j
                    j -= 1
                else:
                    i += 1
        return count
