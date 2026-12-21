from collections import Counter
from typing import List


class Solution:
    def largestInteger(self, nums: List[int], k: int) -> int:
        n = len(nums)
        if k == n:
            return max(nums)  # the only window holds every value
        cnt = Counter(nums)
        if k == 1:
            # each element is its own window: values seen exactly once
            once = [x for x, c in cnt.items() if c == 1]
            return max(once) if once else -1
        # 1 < k < n: only the two end elements can lie in a single window
        best = -1
        for x in (nums[0], nums[-1]):
            if cnt[x] == 1:
                best = max(best, x)
        return best
