from typing import List

MOD = 10**9 + 7


def mat_mul(a, b):
    n = len(a)
    res = [[0] * n for _ in range(n)]
    for i in range(n):
        ai = a[i]
        ri = res[i]
        for k in range(n):
            x = ai[k]
            if x:
                bk = b[k]
                for j in range(n):
                    ri[j] += x * bk[j]
        for j in range(n):
            ri[j] %= MOD
    return res


class Solution:
    def lengthAfterTransformations(self, s: str, t: int, nums: List[int]) -> int:
        # m[c][d] = 1 when one transformation of letter c produces letter d
        m = [[0] * 26 for _ in range(26)]
        for c in range(26):
            for step in range(1, nums[c] + 1):
                m[c][(c + step) % 26] += 1
        vec = [0] * 26
        for ch in s:
            vec[ord(ch) - 97] += 1
        # row vector times m^t, by binary exponentiation
        while t:
            if t & 1:
                vec = [sum(vec[k] * m[k][j] for k in range(26)) % MOD for j in range(26)]
            t >>= 1
            if t:
                m = mat_mul(m, m)
        return sum(vec) % MOD
