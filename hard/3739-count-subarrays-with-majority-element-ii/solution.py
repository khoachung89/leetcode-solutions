from typing import List


class Solution:
    def countMajoritySubarrays(self, nums: List[int], target: int) -> int:
        # +1 for target, -1 otherwise; subarray (i, j] is good iff P[j] > P[i].
        # P moves by exactly 1 per step, so the number of earlier prefixes
        # strictly below the current one can be updated in O(1).
        n = len(nums)
        off = n
        cnt = [0] * (2 * n + 2)  # cnt[v + off]: prefixes seen with value v
        cnt[off] = 1             # empty prefix
        bal = 0
        below = 0                # earlier prefixes with value < bal
        ans = 0
        for x in nums:
            if x == target:
                below += cnt[bal + off]  # prefixes equal to old bal are now below
                bal += 1
            else:
                bal -= 1
                below -= cnt[bal + off]  # prefixes equal to new bal are no longer below
            ans += below
            cnt[bal + off] += 1
        return ans
