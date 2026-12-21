from typing import List


class Solution:
    def numberOfAlternatingGroups(self, colors: List[int], k: int) -> int:
        n = len(colors)
        count = 0
        run = 1  # length of the alternating run that ends at position i (positions wrap around)
        for i in range(1, n + k - 1):
            if colors[i % n] != colors[(i - 1) % n]:
                run += 1
            else:
                run = 1
            # the window of k tiles ending at i starts at i - k + 1; count each start 0..n-1 once
            if i >= k - 1 and run >= k:
                count += 1
        return count
