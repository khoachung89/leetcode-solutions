import heapq
from typing import List


class Solution:
    def minOperations(self, nums: List[int], k: int) -> int:
        n = len(nums)
        if k == 0:
            return 0
        if k > n // 2:  # peaks cannot touch on the circle
            return -1
        # cost of making i a peak by raising nums[i] alone
        val = [max(0, max(nums[i - 1], nums[(i + 1) % n]) + 1 - nums[i]) for i in range(n)]
        left = [(i - 1) % n for i in range(n)]
        right = [(i + 1) % n for i in range(n)]
        alive = [True] * n
        heap = [(v, i) for i, v in enumerate(val)]
        heapq.heapify(heap)
        total = 0
        for step in range(k):
            while True:
                v, x = heapq.heappop(heap)
                if alive[x] and v == val[x]:
                    break
            total += v
            if step == k - 1:
                break
            # regret: picking the merged node later means "take l and r instead of x"
            l, r = left[x], right[x]
            val[x] = val[l] + val[r] - val[x]
            alive[l] = alive[r] = False
            left[x] = left[l]
            right[left[x]] = x
            right[x] = right[r]
            left[right[x]] = x
            heapq.heappush(heap, (val[x], x))
        return total
