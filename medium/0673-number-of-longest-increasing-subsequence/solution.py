from typing import List


class Solution:
    def findNumberOfLIS(self, nums: List[int]) -> int:
        n = len(nums)
        length = [1] * n  # length[i]: longest increasing subsequence ending at i
        count = [1] * n  # count[i]: how many subsequences reach that length ending at i
        for i in range(n):
            for j in range(i):
                if nums[j] < nums[i]:
                    if length[j] + 1 > length[i]:
                        length[i] = length[j] + 1  # a longer chain: start counting again
                        count[i] = count[j]
                    elif length[j] + 1 == length[i]:
                        count[i] += count[j]  # another way to reach the same length
        best = max(length, default=0)
        return sum(c for l, c in zip(length, count) if l == best)
