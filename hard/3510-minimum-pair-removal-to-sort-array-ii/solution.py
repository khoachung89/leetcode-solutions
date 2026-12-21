import heapq
from typing import List


class Solution:
    def minimumPairRemoval(self, nums: List[int]) -> int:
        n = len(nums)
        val = list(nums)
        prv = list(range(-1, n - 1))
        nxt = list(range(1, n + 1))
        nxt[-1] = -1
        alive = [True] * n

        # number of adjacent pairs that are out of order
        bad = sum(1 for i in range(n - 1) if val[i] > val[i + 1])
        heap = [(val[i] + val[i + 1], i) for i in range(n - 1)]
        heapq.heapify(heap)

        ops = 0
        while bad > 0:
            s, i = heapq.heappop(heap)
            j = nxt[i] if alive[i] else -1
            if j == -1 or val[i] + val[j] != s:
                continue  # stale entry
            p, q = prv[i], nxt[j]
            # remove the contributions of the three pairs that change
            if p != -1 and val[p] > val[i]:
                bad -= 1
            if val[i] > val[j]:
                bad -= 1
            if q != -1 and val[j] > val[q]:
                bad -= 1
            # merge j into i
            val[i] = s
            alive[j] = False
            nxt[i] = q
            if q != -1:
                prv[q] = i
            # add the contributions of the two new pairs
            if p != -1:
                if val[p] > val[i]:
                    bad += 1
                heapq.heappush(heap, (val[p] + val[i], p))
            if q != -1:
                if val[i] > val[q]:
                    bad += 1
                heapq.heappush(heap, (val[i] + val[q], i))
            ops += 1
        return ops
