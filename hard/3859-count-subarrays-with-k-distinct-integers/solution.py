import heapq
from collections import defaultdict
from typing import List


class Solution:
    def countSubarrays(self, nums: List[int], k: int, m: int) -> int:
        positions = defaultdict(list)  # value -> its indexes seen so far

        def key(v):
            # Largest left end l for which v occurs at least m times in [l, r].
            p = positions[v]
            return p[len(p) - m] if len(p) >= m else -1

        cnt1 = defaultdict(int)  # window [lo1, r]: at most k distinct
        cnt2 = defaultdict(int)  # window [lo2, r]: at most k - 1 distinct
        distinct1 = distinct2 = 0
        lo1 = lo2 = 0
        heap = []  # (key, value), lazily cleaned
        total = 0
        for r, x in enumerate(nums):
            positions[x].append(r)
            if cnt1[x] == 0:
                distinct1 += 1
            cnt1[x] += 1
            if cnt2[x] == 0:
                distinct2 += 1
            cnt2[x] += 1
            while distinct1 > k:
                y = nums[lo1]
                cnt1[y] -= 1
                if cnt1[y] == 0:
                    distinct1 -= 1
                lo1 += 1
            while distinct2 > k - 1:
                y = nums[lo2]
                cnt2[y] -= 1
                if cnt2[y] == 0:
                    distinct2 -= 1
                lo2 += 1
            heapq.heappush(heap, (key(x), x))
            if distinct1 != k:
                continue
            # Left ends lo1 .. lo2-1 give exactly k distinct values, always the
            # same set (the values of [lo1, r]); each needs l <= key(value).
            while cnt1[heap[0][1]] == 0 or heap[0][0] != key(heap[0][1]):
                heapq.heappop(heap)
            limit = min(lo2 - 1, heap[0][0])
            if limit >= lo1:
                total += limit - lo1 + 1
        return total
