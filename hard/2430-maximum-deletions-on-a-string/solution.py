class Solution:
    def deleteString(self, s: str) -> int:
        n = len(s)
        if s.count(s[0]) == n:  # all characters equal: delete one at a time
            return n
        # nxt[j] = lcp(s[i+1:], s[j:]) while computing row i; cur = row i.
        nxt = [0] * (n + 1)
        dp = [1] * (n + 1)
        for i in range(n - 1, -1, -1):
            cur = [0] * (n + 1)
            ci = s[i]
            best = 1
            for j in range(n - 1, i, -1):
                if s[j] == ci:
                    l = nxt[j + 1] + 1
                    cur[j] = l
                    k = j - i  # length of the prefix we try to delete
                    if l >= k and dp[j] + 1 > best:
                        best = dp[j] + 1
            dp[i] = best
            nxt = cur
        return dp[0]
