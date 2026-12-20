from collections import defaultdict
from typing import List


class Solution:
    def countGood(self, nums: List[int], k: int) -> int:
        n = len(nums)
        cnt = defaultdict(int)
        pairs = 0  # equal pairs inside nums[left..right]
        left = 0
        ans = 0
        for right, x in enumerate(nums):
            pairs += cnt[x]  # x pairs with every earlier copy in the window
            cnt[x] += 1
            # while the window is good, every extension to the right is good too
            while pairs >= k:
                ans += n - right
                y = nums[left]
                cnt[y] -= 1
                pairs -= cnt[y]
                left += 1
        return ans
