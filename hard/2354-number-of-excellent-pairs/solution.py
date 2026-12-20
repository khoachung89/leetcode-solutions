from typing import List


class Solution:
    def countExcellentPairs(self, nums: List[int], k: int) -> int:
        # popcount(a | b) + popcount(a & b) == popcount(a) + popcount(b),
        # so only the bit count of each distinct value matters.
        cnt = [0] * 32
        for x in set(nums):
            cnt[bin(x).count("1")] += 1
        total = 0
        for i in range(32):
            if cnt[i] == 0:
                continue
            for j in range(32):
                if i + j >= k:
                    total += cnt[i] * cnt[j]
        return total
