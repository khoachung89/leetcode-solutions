from typing import List


class Solution:
    def canMakePalindromeQueries(self, s: str, queries: List[List[int]]) -> List[bool]:
        n = len(s)
        half = n // 2
        # Pair position i of the first half with position i of the reversed second half.
        s1 = s[:half]
        s2 = s[half:][::-1]
        pre1 = [[0] * 26]
        pre2 = [[0] * 26]
        mis = [0]
        for i in range(half):
            row = pre1[-1][:]
            row[ord(s1[i]) - 97] += 1
            pre1.append(row)
            row = pre2[-1][:]
            row[ord(s2[i]) - 97] += 1
            pre2.append(row)
            mis.append(mis[-1] + (s1[i] != s2[i]))

        def cnt(pre, l, r):
            if l > r:
                return [0] * 26
            a, b = pre[r + 1], pre[l]
            return [a[k] - b[k] for k in range(26)]

        def bad(l, r):
            return mis[r + 1] - mis[l] if l <= r else 0

        def minus(x, y):
            out = [x[k] - y[k] for k in range(26)]
            return out if min(out) >= 0 else None

        res = []
        for a, b, c, d in queries:
            c, d = n - 1 - d, n - 1 - c  # second interval in s2 coordinates
            outside = mis[half] - bad(a, b) - bad(c, d) + bad(max(a, c), min(b, d))
            if outside > 0:
                res.append(False)
            elif b < c or d < a:  # disjoint
                res.append(cnt(pre1, a, b) == cnt(pre2, a, b) and cnt(pre1, c, d) == cnt(pre2, c, d))
            elif a <= c and d <= b:  # first contains second
                res.append(cnt(pre1, a, b) == cnt(pre2, a, b))
            elif c <= a and b <= d:  # second contains first
                res.append(cnt(pre1, c, d) == cnt(pre2, c, d))
            elif a < c:  # a < c <= b < d
                x = minus(cnt(pre1, a, b), cnt(pre2, a, c - 1))
                y = minus(cnt(pre2, c, d), cnt(pre1, b + 1, d))
                res.append(x is not None and x == y)
            else:  # c < a <= d < b
                x = minus(cnt(pre2, c, d), cnt(pre1, c, a - 1))
                y = minus(cnt(pre1, a, b), cnt(pre2, d + 1, b))
                res.append(x is not None and x == y)
        return res
