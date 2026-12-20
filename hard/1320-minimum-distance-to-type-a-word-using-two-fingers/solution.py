class Solution:
    def minimumDistance(self, word: str) -> int:
        FREE = 26  # the second finger has not been placed yet

        def dist(a: int, b: int) -> int:
            if a == FREE:
                return 0  # a finger's first press costs nothing
            return abs(a // 6 - b // 6) + abs(a % 6 - b % 6)

        INF = float("inf")
        # dp[o] = least cost so far with one finger on the last typed letter
        # and the other finger on o (or FREE).
        dp = [INF] * 27
        dp[FREE] = 0
        letters = [ord(ch) - 65 for ch in word]
        for prev, cur in zip(letters, letters[1:]):
            nxt = [INF] * 27
            for o in range(27):
                if dp[o] == INF:
                    continue
                # The finger on prev types cur; the other one stays on o.
                cost = dp[o] + dist(prev, cur)
                if cost < nxt[o]:
                    nxt[o] = cost
                # The other finger types cur; the finger on prev stays there.
                cost = dp[o] + dist(o, cur)
                if cost < nxt[prev]:
                    nxt[prev] = cost
            dp = nxt
        return min(dp)
