from typing import List


class Solution:
    def countKConstraintSubstrings(self, s: str, k: int, queries: List[List[int]]) -> List[int]:
        n = len(s)
        # left[r]: smallest start such that s[left[r]..r] is valid (non-decreasing in r)
        left = [0] * n
        cnt = [0, 0]
        lo = 0
        for r, ch in enumerate(s):
            cnt[ord(ch) - 48] += 1
            while cnt[0] > k and cnt[1] > k:
                cnt[ord(s[lo]) - 48] -= 1
                lo += 1
            left[r] = lo
        # pre[r + 1] = sum over ends e <= r of (e - left[e] + 1)
        pre = [0] * (n + 1)
        for r in range(n):
            pre[r + 1] = pre[r] + r - left[r] + 1
        # first[l]: first end e with left[e] > l (n if none); ends l..first[l]-1 accept start l
        first = [n] * n
        e = 0
        for l in range(n):
            while e < n and left[e] <= l:
                e += 1
            first[l] = e
        res = []
        for l, r in queries:
            j = min(r + 1, first[l])
            m = j - l  # ends l..j-1: every start from l works
            res.append(m * (m + 1) // 2 + pre[r + 1] - pre[j])
        return res
