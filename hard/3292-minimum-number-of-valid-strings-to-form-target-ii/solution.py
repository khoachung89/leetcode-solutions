from typing import List


class Solution:
    def minValidStrings(self, words: List[str], target: str) -> int:
        n = len(target)
        # reach[i] = longest prefix of some word that matches target at i
        reach = [0] * n
        for w in words:
            s = w + "#" + target
            m = len(s)
            z = [0] * m
            l = r = 0
            for i in range(1, m):
                if i < r:
                    z[i] = min(r - i, z[i - l])
                while i + z[i] < m and s[z[i]] == s[i + z[i]]:
                    z[i] += 1
                if i + z[i] > r:
                    l, r = i, i + z[i]
            off = len(w) + 1
            for i in range(n):
                if z[off + i] > reach[i]:
                    reach[i] = z[off + i]

        # from i we can jump to any of i+1 .. i+reach[i]: fewest jumps to n
        count = end = far = 0
        for i in range(n):
            far = max(far, i + reach[i])
            if i == end:
                if far <= i:
                    return -1
                count += 1
                end = far
                if end >= n:
                    break
        return count
