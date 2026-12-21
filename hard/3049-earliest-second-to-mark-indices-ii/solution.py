import heapq
from typing import List


class Solution:
    def earliestSecondToMarkIndices(self, nums: List[int], changeIndices: List[int]) -> int:
        n, m = len(nums), len(changeIndices)
        total = sum(nums) + n  # cost if every index is decremented to 0 then marked
        first = [-1] * n
        for s in range(m - 1, -1, -1):
            first[changeIndices[s] - 1] = s

        def can(t: int) -> bool:
            free = 0      # seconds after the current one not yet given a job
            need = total  # seconds still needed by indices that are not reset
            heap = []     # values of the indices we reset (min-heap)
            for s in range(t - 1, -1, -1):
                i = changeIndices[s] - 1
                v = nums[i]
                if v <= 1 or first[i] != s:
                    free += 1  # resetting here would not save anything
                    continue
                if free == 0:
                    # no later second left to mark i; swap out a cheaper reset if any
                    if not heap or heap[0] >= v:
                        free += 1
                        continue
                    need += heapq.heappop(heap) + 1  # that index goes back to slow way
                    free += 2                        # its reset and mark seconds return
                heapq.heappush(heap, v)
                need -= v + 1  # i is reset at s and marked later
                free -= 1      # the later mark of i
            return free >= need

        lo, hi = n, m + 1
        while lo < hi:
            mid = (lo + hi) // 2
            if can(mid):
                hi = mid
            else:
                lo = mid + 1
        return lo if lo <= m else -1
