from typing import List


class Solution:
    def kthRemainingInteger(self, nums: List[int], queries: List[List[int]]) -> List[int]:
        # Work with halves: the even value 2t becomes t, so the question is
        # "k-th positive integer missing from a sorted set of removed halves".
        halves = []         # halves of the even values, in index order (sorted)
        before = [0]        # before[i]: how many even values among nums[0..i-1]
        for v in nums:
            if v % 2 == 0:
                halves.append(v // 2)
            before.append(len(halves))
        answer = []
        for l, r, k in queries:
            a, b = before[l], before[r + 1]
            # Smallest j such that the j-th removed half leaves >= k gaps before it.
            lo, hi = 0, b - a
            while lo < hi:
                mid = (lo + hi) // 2
                if halves[a + mid] - (mid + 1) >= k:
                    hi = mid
                else:
                    lo = mid + 1
            answer.append(2 * (k + lo))
        return answer
