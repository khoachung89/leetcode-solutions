from typing import List

MOD = 1_000_000_007


class Solution:
    def maxSum(self, nums: List[int], k: int) -> int:
        cnt = [0] * 31  # how many numbers have each bit set
        for x in nums:
            for b in range(31):
                if x >> b & 1:
                    cnt[b] += 1
        total = 0
        for _ in range(k):
            v = 0
            for b in range(31):  # build the largest number the bits still allow
                if cnt[b] > 0:
                    cnt[b] -= 1
                    v |= 1 << b
            total = (total + v * v) % MOD
        return total
