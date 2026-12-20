from typing import List


class Solution:
    def findThePrefixCommonArray(self, A: List[int], B: List[int]) -> List[int]:
        n = len(A)
        seen = [0] * (n + 1)  # how many of the two prefixes contain each value
        common = 0
        ans = []
        for a, b in zip(A, B):
            seen[a] += 1
            if seen[a] == 2:
                common += 1
            seen[b] += 1
            if seen[b] == 2:
                common += 1
            ans.append(common)
        return ans
