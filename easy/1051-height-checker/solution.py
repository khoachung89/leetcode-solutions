from typing import List


class Solution:
    def heightChecker(self, heights: List[int]) -> int:
        # Counting sort: heights are small (1..100), so count each height,
        # then walk the sorted order and compare it with the line as it is.
        count = [0] * 101
        for h in heights:
            count[h] += 1
        mismatches = 0
        expected = 0
        for h in heights:
            while count[expected] == 0:
                expected += 1
            if h != expected:
                mismatches += 1
            count[expected] -= 1
        return mismatches
