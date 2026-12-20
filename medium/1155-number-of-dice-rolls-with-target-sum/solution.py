class Solution:
    def numRollsToTarget(self, n: int, k: int, target: int) -> int:
        MOD = 1_000_000_007
        # ways[s]: number of ways the dice rolled so far add up to s.
        ways = [1] + [0] * target
        for _ in range(n):
            nxt = [0] * (target + 1)
            window = 0  # ways[s-k] + ... + ways[s-1]
            for s in range(1, target + 1):
                window += ways[s - 1]
                if s - k - 1 >= 0:
                    window -= ways[s - k - 1]
                window %= MOD
                nxt[s] = window
            ways = nxt
        return ways[target]
