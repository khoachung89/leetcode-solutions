from typing import List


class Solution:
    def minInitialStrength(self, monsters: List[int], boosts: List[List[int]]) -> int:
        n = len(monsters)
        # Bonus at each index from a difference array over the boost ranges.
        diff = [0] * (n + 1)
        for l, r, v in boosts:
            diff[l] += v
            diff[r + 1] -= v
        bonus = [0] * n
        run = 0
        for i in range(n):
            run += diff[i]
            bonus[i] = run
        # need = smallest strength that must be in hand when monster i is met so that
        # monsters i..n-1 all fall. Going backwards:
        #   beat monster i: strength >= monsters[i] - bonus[i]
        #   keep need_next after it: if need_next > 0, strength - monsters[i] >= need_next
        #   (when need_next == 0 the clamp at 0 already suffices).
        need = 0
        for i in range(n - 1, -1, -1):
            nxt = need + monsters[i] if need > 0 else 0
            need = max(0, monsters[i] - bonus[i], nxt)
        return need
