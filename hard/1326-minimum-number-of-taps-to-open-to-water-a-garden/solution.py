from typing import List


class Solution:
    def minTaps(self, n: int, ranges: List[int]) -> int:
        # reach[l] = furthest right end of any tap whose watered interval starts at l.
        reach = [0] * (n + 1)
        for i, r in enumerate(ranges):
            left, right = max(0, i - r), min(n, i + r)
            reach[left] = max(reach[left], right)
        # Jump Game II: each tap opened extends the watered prefix [0, end].
        taps = end = far = 0
        for i in range(n):
            far = max(far, reach[i])
            if i == end:  # the current prefix is used up; open the best tap seen
                if far <= i:
                    return -1  # nothing covers the stretch just after i
                taps += 1
                end = far
        return taps
