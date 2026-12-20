from typing import List

MOD = 1337


class Solution:
    def superPow(self, a: int, b: List[int]) -> int:
        def pow_mod(base: int, exp: int) -> int:  # exp is a single digit 0..10
            result = 1
            for _ in range(exp):
                result = result * base % MOD
            return result

        a %= MOD
        result = 1
        # a^(10*rest + d) = (a^rest)^10 * a^d, read the exponent's digits left to right.
        for d in b:
            result = pow_mod(result, 10) * pow_mod(a, d) % MOD
        return result
