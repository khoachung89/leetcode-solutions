from typing import List


class Solution:
    def topKFrequent(self, nums: List[int], k: int) -> List[int]:
        count = {}
        for x in nums:
            count[x] = count.get(x, 0) + 1
        # buckets[f] = values that appear exactly f times (f is at most len(nums)).
        buckets = [[] for _ in range(len(nums) + 1)]
        for x, f in count.items():
            buckets[f].append(x)
        ans = []
        for f in range(len(nums), 0, -1):  # highest frequency first
            for x in buckets[f]:
                ans.append(x)
                if len(ans) == k:
                    return ans
        return ans
