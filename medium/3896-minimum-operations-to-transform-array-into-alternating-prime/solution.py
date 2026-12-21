from typing import List


class Solution:
    def minOperations(self, nums: List[int]) -> int:
        limit = max(nums) + 200  # the next prime after any value <= 10^5 is well within this
        is_prime = [True] * (limit + 1)
        is_prime[0] = is_prime[1] = False
        for i in range(2, int(limit ** 0.5) + 1):
            if is_prime[i]:
                is_prime[i * i :: i] = [False] * len(range(i * i, limit + 1, i))
        # next_prime[x] = smallest prime >= x
        next_prime = [0] * (limit + 2)
        next_prime[limit + 1] = limit + 1  # sentinel, never reached in practice
        for x in range(limit, -1, -1):
            next_prime[x] = x if is_prime[x] else next_prime[x + 1]
        ops = 0
        for i, x in enumerate(nums):
            if i % 2 == 0:
                ops += next_prime[x] - x
            elif is_prime[x]:
                ops += 2 if x == 2 else 1  # 2 -> 4; any odd prime + 1 is even and > 2
        return ops
