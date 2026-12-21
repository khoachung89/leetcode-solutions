from typing import List


def z_function(t: str) -> List[int]:
    n = len(t)
    z = [0] * n
    l = r = 0
    for i in range(1, n):
        if i < r:
            z[i] = min(r - i, z[i - l])
        while i + z[i] < n and t[z[i]] == t[i + z[i]]:
            z[i] += 1
        if i + z[i] > r:
            l, r = i, i + z[i]
    return z


class Solution:
    def minStartingIndex(self, s: str, pattern: str) -> int:
        n, m = len(s), len(pattern)
        # pre[i]: longest common prefix of s[i:] and pattern
        z1 = z_function(pattern + "\x00" + s)
        # suf: longest common suffix of s[:j+1] and pattern, read on reversed strings
        z2 = z_function(pattern[::-1] + "\x00" + s[::-1])
        for i in range(n - m + 1):
            pre = z1[m + 1 + i]
            suf = z2[m + 1 + (n - i - m)]
            if pre + suf >= m - 1:
                return i
        return -1
