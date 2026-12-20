class Solution:
    def sumScores(self, s: str) -> int:
        n = len(s)
        z = [0] * n  # z[i] = longest common prefix of s and s[i:]
        left = right = 0  # [left, right) is the rightmost known match of a prefix
        total = n  # the whole string matches itself
        for i in range(1, n):
            if i < right:
                z[i] = min(right - i, z[i - left])  # reuse the mirrored value
            while i + z[i] < n and s[z[i]] == s[i + z[i]]:
                z[i] += 1
            if i + z[i] > right:
                left, right = i, i + z[i]
            total += z[i]
        return total
