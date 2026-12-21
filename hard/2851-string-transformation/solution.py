class Solution:
    def numberOfWays(self, s: str, t: str, k: int) -> int:
        MOD = 10**9 + 7
        n = len(s)
        # Every operation is a rotation by a nonzero shift; find the shifts that turn s into t.
        # KMP failure function of t, then scan s + s[:-1].
        fail = [0] * n
        j = 0
        for i in range(1, n):
            while j and t[i] != t[j]:
                j = fail[j - 1]
            if t[i] == t[j]:
                j += 1
            fail[i] = j
        text = s + s[:-1]
        zero_ok = False  # shift 0 (s == t)
        others = 0  # number of nonzero shifts that work
        j = 0
        for i, ch in enumerate(text):
            while j and ch != t[j]:
                j = fail[j - 1]
            if ch == t[j]:
                j += 1
            if j == n:
                start = i - n + 1
                if start == 0:
                    zero_ok = True
                else:
                    others += 1
                j = fail[j - 1]
        # ways to land on shift 0 / on one given nonzero shift after k moves
        inv_n = pow(n, MOD - 2, MOD)
        sign = 1 if k % 2 == 0 else MOD - 1
        pw = pow(n - 1, k, MOD)
        f0 = (pw + (n - 1) * sign) % MOD * inv_n % MOD
        f1 = (pw - sign) % MOD * inv_n % MOD
        return ((f0 if zero_ok else 0) + others * f1) % MOD
