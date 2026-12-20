from typing import List


class Solution:
    def countSubarrays(self, nums: List[int], k: int) -> int:
        pos = nums.index(k)
        # balance = (# values > k) - (# values < k); k is the median iff balance is 0 or 1
        count = {0: 1}
        bal = 0
        for i in range(pos - 1, -1, -1):
            bal += 1 if nums[i] > k else -1
            count[bal] = count.get(bal, 0) + 1
        ans = 0
        bal = 0
        for j in range(pos, len(nums)):
            if j > pos:
                bal += 1 if nums[j] > k else -1
            ans += count.get(-bal, 0) + count.get(1 - bal, 0)
        return ans
