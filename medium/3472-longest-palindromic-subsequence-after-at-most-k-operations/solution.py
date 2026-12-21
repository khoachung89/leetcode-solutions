class Solution:
    def longestPalindromicSubsequence(self, s: str, k: int) -> int:
        n = len(s)
        codes = [ord(c) - 97 for c in s]

        def cost(a: int, b: int) -> int:
            d = abs(a - b)
            return min(d, 26 - d)

        # prev[j][r]: best length inside s[i+1..j] with at most r operations
        prev = [[0] * (k + 1) for _ in range(n)]
        for i in range(n - 1, -1, -1):
            cur = [[0] * (k + 1) for _ in range(n)]
            cur[i] = [1] * (k + 1)
            for j in range(i + 1, n):
                c = cost(codes[i], codes[j])
                row, left, down = cur[j], cur[j - 1], prev[j]
                inner = prev[j - 1] if j - 1 > i else None
                for r in range(k + 1):
                    best = left[r] if left[r] > down[r] else down[r]
                    if c <= r:
                        pair = 2 + (inner[r - c] if inner is not None else 0)
                        if pair > best:
                            best = pair
                    row[r] = best
            prev = cur
        return prev[n - 1][k]
