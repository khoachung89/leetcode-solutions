class Solution:
    def maxProduct(self, s: str) -> int:
        n = len(s)
        # Manacher (odd lengths): rad[i] = number of k >= 1 with s[i-k+1..i+k-1] a palindrome
        rad = [0] * n
        l, r = 0, -1
        for i in range(n):
            k = 1 if i > r else min(rad[l + r - i], r - i + 1)
            while i - k >= 0 and i + k < n and s[i - k] == s[i + k]:
                k += 1
            rad[i] = k
            if i + k - 1 > r:
                l, r = i - k + 1, i + k - 1

        # pre[i]: longest odd palindrome inside s[0..i]
        pre = [0] * n
        for c in range(n):
            e = c + rad[c] - 1
            pre[e] = max(pre[e], 2 * rad[c] - 1)
        for i in range(n - 2, -1, -1):  # trimming both ends moves the right end left
            pre[i] = max(pre[i], pre[i + 1] - 2)
        for i in range(1, n):
            pre[i] = max(pre[i], pre[i - 1])

        # suf[i]: longest odd palindrome inside s[i..n-1]
        suf = [0] * n
        for c in range(n):
            b = c - rad[c] + 1
            suf[b] = max(suf[b], 2 * rad[c] - 1)
        for i in range(1, n):
            suf[i] = max(suf[i], suf[i - 1] - 2)
        for i in range(n - 2, -1, -1):
            suf[i] = max(suf[i], suf[i + 1])

        return max(pre[i] * suf[i + 1] for i in range(n - 1))
