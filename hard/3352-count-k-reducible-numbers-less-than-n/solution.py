class Solution:
    def countKReducibleNumbers(self, s: str, k: int) -> int:
        MOD = 10**9 + 7
        n = len(s)
        # steps[c] = operations needed to bring c down to 1
        steps = [0] * (n + 1)
        for c in range(2, n + 1):
            steps[c] = 1 + steps[bin(c).count("1")]
        comb = [[0] * (n + 1) for _ in range(n + 1)]
        for i in range(n + 1):
            comb[i][0] = 1
            for j in range(1, i + 1):
                comb[i][j] = (comb[i - 1][j - 1] + comb[i - 1][j]) % MOD
        # with_ones[c] = how many numbers below n have exactly c set bits
        with_ones = [0] * (n + 1)
        ones = 0
        for i, ch in enumerate(s):
            if ch == "1":
                free = n - i - 1  # put 0 here, the lower bits are free
                for j in range(free + 1):
                    with_ones[ones + j] = (with_ones[ones + j] + comb[free][j]) % MOD
                ones += 1
        ans = 0
        for c in range(1, n + 1):
            if 1 + steps[c] <= k:
                ans = (ans + with_ones[c]) % MOD
        return ans
