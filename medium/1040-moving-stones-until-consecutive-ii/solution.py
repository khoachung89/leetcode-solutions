from typing import List


class Solution:
    def numMovesStonesII(self, stones: List[int]) -> List[int]:
        s = sorted(stones)
        n = len(s)
        # Max: the first move gives up one end gap; afterwards every empty slot can be used once.
        most = max(s[n - 1] - s[1], s[n - 2] - s[0]) - (n - 2)
        # Min: slide a window of width n and count the stones already inside it.
        least = n
        i = 0
        for j in range(n):
            while s[j] - s[i] + 1 > n:
                i += 1
            inside = j - i + 1
            if inside == n - 1 and s[j] - s[i] + 1 == n - 1:
                # n-1 stones packed tightly and one far away: needs 2 moves, not 1.
                least = min(least, 2)
            else:
                least = min(least, n - inside)
        return [least, most]
