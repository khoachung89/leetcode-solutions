class Solution:
    def countValidStrings(self, n: int, k: int) -> int:
        MOD = 10**9 + 7
        # The first k characters are free; every later one only has to differ from the one k places back.
        return pow(26, k, MOD) * pow(25, n - k, MOD) % MOD
