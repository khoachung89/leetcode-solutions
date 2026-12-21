from typing import List


class Solution:
    def numberOfAlternatingGroups(self, colors: List[int]) -> int:
        n = len(colors)
        count = 0
        for i in range(n):
            # tile i is the middle of a group when it differs from both circular neighbours
            if colors[i] != colors[i - 1] and colors[i] != colors[(i + 1) % n]:
                count += 1
        return count
