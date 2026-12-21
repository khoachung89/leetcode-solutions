from typing import List


class Solution:
    def makeParityAlternating(self, nums: List[int]) -> List[int]:
        n = len(nums)
        costs = []
        for start in (0, 1):  # parity wanted at even indexes
            cost = sum(1 for i, x in enumerate(nums) if (x & 1) != (start ^ (i & 1)))
            costs.append(cost)
        best = min(costs)
        best_range = None
        for start in (0, 1):
            if costs[start] != best:
                continue
            # Each element offers its candidate values: itself if its parity
            # already fits, otherwise x - 1 or x + 1 (exactly one operation).
            points = []
            for i, x in enumerate(nums):
                if (x & 1) == (start ^ (i & 1)):
                    points.append((x, i))
                else:
                    points.append((x - 1, i))
                    points.append((x + 1, i))
            points.sort()
            r = self._smallest_window(points, n)
            if best_range is None or r < best_range:
                best_range = r
        return [best, best_range]

    @staticmethod
    def _smallest_window(points, n):
        # Smallest value window that holds at least one candidate of every element.
        count = [0] * n
        covered = 0
        best = None
        left = 0
        for value, owner in points:
            if count[owner] == 0:
                covered += 1
            count[owner] += 1
            while covered == n:
                width = value - points[left][0]
                if best is None or width < best:
                    best = width
                lo_owner = points[left][1]
                count[lo_owner] -= 1
                if count[lo_owner] == 0:
                    covered -= 1
                left += 1
        return best
