class Solution:
    def largestPalindrome(self, n: int, k: int) -> str:
        half = (n + 1) // 2
        pw = [1] * n  # pw[p] = 10^p mod k
        for p in range(1, n):
            pw[p] = pw[p - 1] * 10 % k
        # w[i]: what one unit of digit at mirrored positions i and n-1-i adds, mod k
        w = [(pw[i] + pw[n - 1 - i]) % k if i != n - 1 - i else pw[i] for i in range(half)]
        # can[i][r]: pairs i..half-1 can add exactly r (mod k)
        can = [[False] * k for _ in range(half + 1)]
        can[half][0] = True
        for i in range(half - 1, -1, -1):
            nxt, cur = can[i + 1], can[i]
            for r in range(k):
                if nxt[r]:
                    for d in range(10):
                        cur[(r + d * w[i]) % k] = True
        # greedy from the outside in: largest digit that keeps a total of 0 reachable
        digits = []
        need = 0  # what pairs i..half-1 must still add
        for i in range(half):
            for d in range(9, -1, -1):
                rest = (need - d * w[i]) % k
                if can[i + 1][rest]:
                    digits.append(d)
                    need = rest
                    break
        left = "".join(map(str, digits))
        return left + left[: n // 2][::-1]
