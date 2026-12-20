MOD = 10**9 + 7


class Solution:
    def countGoodNumbers(self, n: int) -> int:
        def power(base: int, exp: int) -> int:
            result = 1
            base %= MOD
            while exp > 0:
                if exp & 1:
                    result = result * base % MOD
                base = base * base % MOD
                exp >>= 1
            return result

        even_positions = (n + 1) // 2  # indexes 0, 2, 4, ...: 5 even digits each
        odd_positions = n // 2  # indexes 1, 3, 5, ...: 4 prime digits each
        return power(5, even_positions) * power(4, odd_positions) % MOD
