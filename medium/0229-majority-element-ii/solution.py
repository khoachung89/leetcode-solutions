from typing import List


class Solution:
    def majorityElement(self, nums: List[int]) -> List[int]:
        # Phase 1: Boyer-Moore voting with two candidates.
        cand1, cand2, cnt1, cnt2 = 0, 1, 0, 0
        for x in nums:
            if x == cand1:
                cnt1 += 1
            elif x == cand2:
                cnt2 += 1
            elif cnt1 == 0:
                cand1, cnt1 = x, 1
            elif cnt2 == 0:
                cand2, cnt2 = x, 1
            else:
                cnt1 -= 1  # x cancels one vote of each candidate
                cnt2 -= 1
        # Phase 2: the candidates are only possibilities; count them for real.
        limit = len(nums) // 3
        return [c for c in (cand1, cand2) if nums.count(c) > limit]
