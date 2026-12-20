from typing import List


class Solution:
    def maxSumRangeQuery(self, nums: List[int], requests: List[List[int]]) -> int:
        MOD = 10**9 + 7
        n = len(nums)
        # Difference array: how many requests cover each index.
        diff = [0] * (n + 1)
        for start, end in requests:
            diff[start] += 1
            diff[end + 1] -= 1
        freq = [0] * n
        running = 0
        for i in range(n):
            running += diff[i]
            freq[i] = running
        # Largest numbers go to the most-requested indexes.
        nums_sorted = sorted(nums)
        freq.sort()
        total = 0
        for a, b in zip(nums_sorted, freq):
            total = (total + a * b) % MOD
        return total
