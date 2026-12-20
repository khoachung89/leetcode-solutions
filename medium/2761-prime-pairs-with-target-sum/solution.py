from typing import List


class Solution:
    def findPrimePairs(self, n: int) -> List[List[int]]:
        if n < 4:
            return []
        is_prime = bytearray([1]) * (n + 1)
        is_prime[0] = is_prime[1] = 0
        i = 2
        while i * i <= n:
            if is_prime[i]:
                is_prime[i * i :: i] = bytearray(len(range(i * i, n + 1, i)))
            i += 1
        return [[x, n - x] for x in range(2, n // 2 + 1) if is_prime[x] and is_prime[n - x]]
