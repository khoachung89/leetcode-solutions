from typing import List

MOD = 10**9 + 7


class Solution:
    def sumDecoded(self, nums: List[int]) -> int:
        total = 0
        for v in nums:
            width = v % 10
            digits = str(v // 10)
            x = int(digits[:width])
            y = int(digits[width:])
            total = (total + pow(x, y, MOD)) % MOD
        return total
