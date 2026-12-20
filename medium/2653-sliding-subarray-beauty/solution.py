from typing import List


class Solution:
    def getSubarrayBeauty(self, nums: List[int], k: int, x: int) -> List[int]:
        # Values lie in [-50, 50]: count only the negatives in the window,
        # cnt[v + 50] for v in -50..-1.
        cnt = [0] * 50
        ans = []
        for i, v in enumerate(nums):
            if v < 0:
                cnt[v + 50] += 1
            if i >= k and nums[i - k] < 0:
                cnt[nums[i - k] + 50] -= 1  # drop the element leaving the window
            if i >= k - 1:
                seen, beauty = 0, 0
                for b in range(50):  # from -50 upward: the x-th smallest negative
                    seen += cnt[b]
                    if seen >= x:
                        beauty = b - 50
                        break
                ans.append(beauty)
        return ans
