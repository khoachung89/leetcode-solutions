class Solution:
    def canMakeSubsequence(self, s: str, t: str) -> bool:
        m, n = len(s), len(t)
        if m > n:
            return False
        # pre[i]: first free index of t after greedily matching s[:i] from the left (n + 1 = impossible)
        pre = [0] * (m + 1)
        j = 0
        for i in range(m):
            while j < n and t[j] != s[i]:
                j += 1
            if j == n:
                for r in range(i + 1, m + 1):
                    pre[r] = n + 1
                break
            j += 1
            pre[i + 1] = j
        if pre[m] <= n:
            return True  # already a subsequence
        # suf[i]: latest start in t where s[i:] can still be matched greedily from the right (-1 = impossible)
        suf = [0] * (m + 1)
        suf[m] = n
        j = n - 1
        for i in range(m - 1, -1, -1):
            while j >= 0 and t[j] != s[i]:
                j -= 1
            if j < 0:
                for r in range(i, -1, -1):
                    suf[r] = -1
                break
            suf[i] = j
            j -= 1
        # replace s[i]: it may take any single free slot strictly between the two matched parts
        for i in range(m):
            if pre[i] < n and suf[i + 1] > pre[i]:
                return True
        return False
