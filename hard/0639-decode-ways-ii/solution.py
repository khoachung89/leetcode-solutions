class Solution:
    def numDecodings(self, s: str) -> int:
        MOD = 10**9 + 7

        def one(c: str) -> int:
            # ways to read c alone as a letter
            if c == "*":
                return 9
            return 0 if c == "0" else 1

        def two(a: str, b: str) -> int:
            # ways to read the pair ab as one letter 10..26
            if a == "*" and b == "*":
                return 15  # 11-19 and 21-26
            if a == "*":
                return 2 if b <= "6" else 1  # 1b and maybe 2b
            if b == "*":
                return 9 if a == "1" else 6 if a == "2" else 0
            v = int(a + b)
            return 1 if 10 <= v <= 26 else 0

        prev2, prev1 = 1, one(s[0])  # f(i-2), f(i-1)
        for i in range(1, len(s)):
            cur = (one(s[i]) * prev1 + two(s[i - 1], s[i]) * prev2) % MOD
            prev2, prev1 = prev1, cur
        return prev1
