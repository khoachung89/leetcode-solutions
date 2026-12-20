from array import array


class Solution:
    def numberOfCombinations(self, num: str) -> int:
        MOD = 10**9 + 7
        n = len(num)
        # g[i][l]: ways to split num[i:] when its first number has length >= l
        # (l in 1..n-i; index n-i+1 is a 0 sentinel).
        g = [None] * n
        # lcp[j]: longest common prefix of num[i:] and num[j:] for the current i
        lcp = array("i", [0]) * (n + 1)
        for i in range(n - 1, -1, -1):
            ci = num[i]
            for j in range(i + 1, n):  # ascending: lcp[j + 1] still holds row i + 1
                lcp[j] = lcp[j + 1] + 1 if num[j] == ci else 0
            row = array("i", [0]) * (n - i + 2)
            g[i] = row
            if ci == "0":
                continue  # no number may start with 0
            for l in range(n - i, 0, -1):
                j = i + l
                if j == n:
                    cnt = 1  # the first number takes the whole suffix
                else:
                    nxt = g[j]
                    rest = n - j
                    if l <= rest:
                        c = lcp[j]
                        # num[i:j] <= num[j:j+l] lets the next number have length exactly l
                        if c >= l or num[i + c] < num[j + c]:
                            cnt = nxt[l]
                        else:
                            cnt = nxt[l + 1]
                    else:
                        cnt = 0
                row[l] = (cnt + row[l + 1]) % MOD
        return g[0][1] if n > 0 else 0
