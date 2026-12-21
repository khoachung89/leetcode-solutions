class Solution:
    def longestBalanced(self, s: str) -> int:
        n = len(s)
        best = 0
        for i in range(n):
            cnt = [0] * 26
            distinct = top = 0
            for j in range(i, n):
                c = ord(s[j]) - 97
                if cnt[c] == 0:
                    distinct += 1
                cnt[c] += 1
                top = max(top, cnt[c])
                # balanced: every present letter has the top count
                if top * distinct == j - i + 1:
                    best = max(best, j - i + 1)
        return best
