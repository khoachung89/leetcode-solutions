from typing import List


class Solution:
    def maximumAND(self, nums: List[int], k: int, m: int) -> int:
        answer = 0
        # Any final value is at most max(nums) + k < 2^31, so bits 30..0 suffice.
        for bit in range(30, -1, -1):
            want = answer | (1 << bit)
            costs = []
            for x in nums:
                missing = want & ~x
                if missing == 0:
                    costs.append(0)
                    continue
                # Smallest y >= x containing `want`: keep x above the highest missing bit h,
                # set bit h, and below it put only the bits of `want`.
                h = missing.bit_length() - 1
                y = (x >> (h + 1) << (h + 1)) | (1 << h) | (want & ((1 << h) - 1))
                costs.append(y - x)
            costs.sort()
            if sum(costs[:m]) <= k:
                answer = want
        return answer
