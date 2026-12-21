class Solution:
    def countSubstrings(self, s: str) -> int:
        # cnt[d][r]: substrings ending at the current position whose value mod d is r
        cnt = [[0] * d for d in range(10)]
        total = 0
        for ch in s:
            x = ord(ch) - 48
            for d in range(1, 10):
                old = cnt[d]
                row = [0] * d
                for r in range(d):
                    if old[r]:
                        row[(r * 10 + x) % d] += old[r]
                row[x % d] += 1  # the one-digit substring
                cnt[d] = row
            if x:
                total += cnt[x][0]
        return total
