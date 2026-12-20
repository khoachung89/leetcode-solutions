class Solution:
    def canIWin(self, maxChoosableInteger: int, desiredTotal: int) -> bool:
        m = maxChoosableInteger
        if desiredTotal <= 0:
            return True
        if m * (m + 1) // 2 < desiredTotal:
            return False  # even all numbers together never reach the total
        # memo[mask]: 0 unknown, 1 the player to move wins, 2 loses.
        # The running total is fixed by the mask, so the mask alone is the state.
        memo = bytearray(1 << m)

        def wins(mask: int, remaining: int) -> bool:
            if memo[mask]:
                return memo[mask] == 1
            result = False
            for i in range(m):
                bit = 1 << i
                if mask & bit:
                    continue
                if i + 1 >= remaining or not wins(mask | bit, remaining - i - 1):
                    result = True
                    break
            memo[mask] = 1 if result else 2
            return result

        return wins(0, desiredTotal)
