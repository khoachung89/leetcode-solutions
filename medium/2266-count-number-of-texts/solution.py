class Solution:
    def countTexts(self, pressedKeys: str) -> int:
        MOD = 10**9 + 7
        n = len(pressedKeys)
        # dp[i] = number of messages that produce the first i key presses
        dp = [0] * (n + 1)
        dp[0] = 1
        for i in range(1, n + 1):
            ch = pressedKeys[i - 1]
            limit = 4 if ch in "79" else 3
            total = 0
            # The last letter uses j presses of the same key (j = 1..limit).
            for j in range(1, limit + 1):
                if i - j < 0 or pressedKeys[i - j] != ch:
                    break
                total += dp[i - j]
            dp[i] = total % MOD
        return dp[n]
