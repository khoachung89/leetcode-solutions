from collections import deque
from typing import List


class Solution:
    def primeSubarray(self, nums: List[int], k: int) -> int:
        limit = max(nums) + 1
        is_prime = [False, False] + [True] * max(0, limit - 2)
        i = 2
        while i * i < limit:
            if is_prime[i]:
                for j in range(i * i, limit, i):
                    is_prime[j] = False
            i += 1

        maxq = deque()  # indexes of primes, values decreasing
        minq = deque()  # indexes of primes, values increasing
        left = 0
        last = second = -1  # index of the latest prime and of the one before it
        total = 0
        for r, x in enumerate(nums):
            if is_prime[x]:
                second, last = last, r
                while maxq and nums[maxq[-1]] <= x:
                    maxq.pop()
                maxq.append(r)
                while minq and nums[minq[-1]] >= x:
                    minq.pop()
                minq.append(r)
                # shrink until the primes inside the window are within k of each other
                while nums[maxq[0]] - nums[minq[0]] > k:
                    left += 1
                    if maxq[0] < left:
                        maxq.popleft()
                    if minq[0] < left:
                        minq.popleft()
            # starts in [left, second] keep the gap rule and include two primes
            if second >= left:
                total += second - left + 1
        return total
