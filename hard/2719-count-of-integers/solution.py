class Solution:
    def count(self, num1: str, num2: str, min_sum: int, max_sum: int) -> int:
        MOD = 10**9 + 7

        def upto(s: str) -> int:
            # numbers in [0, s] whose digit sum lies in [min_sum, max_sum]
            free = [0] * (max_sum + 1)  # free[t]: prefixes already below s with digit sum t
            tight = 0  # digit sum of the prefix equal to s
            for ch in s:
                d = int(ch)
                nxt = [0] * (max_sum + 1)
                for t, ways in enumerate(free):
                    if ways:
                        for e in range(min(9, max_sum - t) + 1):
                            nxt[t + e] = (nxt[t + e] + ways) % MOD
                for e in range(d):  # leave the tight path with a smaller digit
                    if tight + e <= max_sum:
                        nxt[tight + e] = (nxt[tight + e] + 1) % MOD
                free = nxt
                tight += d
            result = sum(free[min_sum:]) % MOD
            if min_sum <= tight <= max_sum:
                result += 1  # s itself
            return result % MOD

        own = sum(int(ch) for ch in num1)
        extra = 1 if min_sum <= own <= max_sum else 0
        return (upto(num2) - upto(num1) + extra) % MOD
