import heapq
from typing import List


class Solution:
    def smallestRange(self, nums: List[List[int]]) -> List[int]:
        # One pointer per list; the heap holds (value, list index, position) of each pointed value.
        heap = [(lst[0], i, 0) for i, lst in enumerate(nums)]
        heapq.heapify(heap)
        cur_max = max(lst[0] for lst in nums)
        best = [heap[0][0], cur_max]
        while True:
            lo, i, pos = heapq.heappop(heap)
            # The window [lo, cur_max] holds one value from every list.
            if cur_max - lo < best[1] - best[0]:
                best = [lo, cur_max]
            if pos + 1 == len(nums[i]):
                return best  # list i is used up: the minimum cannot move any further
            nxt = nums[i][pos + 1]
            cur_max = max(cur_max, nxt)
            heapq.heappush(heap, (nxt, i, pos + 1))
