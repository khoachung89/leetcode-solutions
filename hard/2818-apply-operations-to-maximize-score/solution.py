from typing import List

MOD = 10**9 + 7


class Solution:
    def maximumScore(self, nums: List[int], k: int) -> int:
        n = len(nums)
        top = max(nums)
        # Sieve: score[v] = number of distinct primes dividing v.
        score = [0] * (top + 1)
        for p in range(2, top + 1):
            if score[p] == 0:  # p is prime
                for q in range(p, top + 1, p):
                    score[q] += 1
        s = [score[v] for v in nums]
        # left[i]: nearest index to the left with score >= s[i] (it would win the tie).
        # right[i]: nearest index to the right with score > s[i].
        left = [-1] * n
        right = [n] * n
        stack = []
        for i in range(n):
            while stack and s[stack[-1]] < s[i]:
                right[stack.pop()] = i
            left[i] = stack[-1] if stack else -1
            stack.append(i)
        result = 1
        for i in sorted(range(n), key=lambda i: -nums[i]):
            if k == 0:
                break
            # Number of subarrays in which nums[i] is the chosen element.
            take = min(k, (i - left[i]) * (right[i] - i))
            result = result * pow(nums[i], take, MOD) % MOD
            k -= take
        return result
