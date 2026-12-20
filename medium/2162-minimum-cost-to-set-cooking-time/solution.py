class Solution:
    def minCostSetTime(self, startAt: int, moveCost: int, pushCost: int, targetSeconds: int) -> int:
        def cost(minutes: int, seconds: int) -> int:
            digits = str(minutes * 100 + seconds)  # leading zeros are never typed
            total, finger = 0, startAt
            for ch in digits:
                d = ord(ch) - 48
                if d != finger:
                    total += moveCost
                    finger = d
                total += pushCost
            return total

        best = float("inf")
        # Only two readings can matter: m minutes with s seconds, or m - 1 minutes with s + 60.
        for minutes in range(100):
            seconds = targetSeconds - 60 * minutes
            if 0 <= seconds <= 99:
                best = min(best, cost(minutes, seconds))
        return best
