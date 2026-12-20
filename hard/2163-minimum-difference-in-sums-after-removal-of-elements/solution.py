import heapq
from typing import List


class Solution:
    def minimumDifference(self, nums: List[int]) -> int:
        n = len(nums) // 3
        # left[k]: smallest sum of n values chosen from nums[0:k], for k in n..2n.
        left = [0] * (2 * n + 1)
        heap = [-x for x in nums[:n]]  # max-heap of the kept small values
        heapq.heapify(heap)
        total = sum(nums[:n])
        left[n] = total
        for k in range(n, 2 * n):
            x = nums[k]
            if x < -heap[0]:  # x replaces the largest kept value
                total += x + heapq.heappushpop(heap, -x)
            left[k + 1] = total

        # right[k]: largest sum of n values chosen from nums[k:], for k in n..2n.
        right = [0] * (2 * n + 1)
        heap = nums[2 * n:]  # min-heap of the kept large values
        heapq.heapify(heap)
        total = sum(heap)
        right[2 * n] = total
        for k in range(2 * n - 1, n - 1, -1):
            x = nums[k]
            if x > heap[0]:  # x replaces the smallest kept value
                total += x - heapq.heappushpop(heap, x)
            right[k] = total

        return min(left[k] - right[k] for k in range(n, 2 * n + 1))
