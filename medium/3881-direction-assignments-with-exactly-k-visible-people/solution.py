class Solution:
    def countVisiblePeople(self, n: int, pos: int, k: int) -> int:
        MOD = 10**9 + 7
        # Each of the other n - 1 people has exactly one direction that makes them
        # visible (L on the left side, R on the right side), so the visible set is any
        # k of them: C(n - 1, k). The person at pos chooses freely: times 2.
        m = n - 1
        num = den = 1
        for i in range(1, k + 1):
            num = num * (m - k + i) % MOD
            den = den * i % MOD
        return 2 * num * pow(den, MOD - 2, MOD) % MOD
