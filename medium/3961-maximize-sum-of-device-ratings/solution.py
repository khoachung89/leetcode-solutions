from typing import List


class Solution:
    def maxRatings(self, units: List[List[int]]) -> int:
        if len(units[0]) == 1:
            # A device that gives away its only unit drops to 0: never worth it.
            return sum(row[0] for row in units)
        smallest = float("inf")   # smallest unit overall
        sum_second = 0
        min_second = float("inf")
        for row in units:
            a = b = float("inf")  # two smallest units of this device
            for x in row:
                if x < a:
                    a, b = x, a
                elif x < b:
                    b = x
            smallest = min(smallest, a)
            sum_second += b
            min_second = min(min_second, b)
        # Every device except one sink gives away its smallest unit and rates
        # its second smallest; the sink collects the overall smallest unit.
        return smallest + sum_second - min_second
