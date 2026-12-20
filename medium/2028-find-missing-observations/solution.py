from typing import List


class Solution:
    def missingRolls(self, rolls: List[int], mean: int, n: int) -> List[int]:
        need = mean * (len(rolls) + n) - sum(rolls)
        if need < n or need > 6 * n:
            return []
        # spread the total evenly: everyone gets the base, the first `extra` get one more
        base, extra = divmod(need, n)
        return [base + 1] * extra + [base] * (n - extra)
