class Solution:
    def getMoneyAmount(self, n: int) -> int:
        # cost[lo][hi]: money that guarantees a win when the number is in lo..hi.
        cost = [[0] * (n + 2) for _ in range(n + 2)]
        for length in range(2, n + 1):
            for lo in range(1, n - length + 2):
                hi = lo + length - 1
                best = float("inf")
                for guess in range(lo, hi + 1):
                    # We pay `guess`, then the adversary sends us to the worse side.
                    worst = guess + max(cost[lo][guess - 1], cost[guess + 1][hi])
                    if worst < best:
                        best = worst
                cost[lo][hi] = best
        return cost[1][n]
