from typing import List


class Solution:
    def minOperations(self, queries: List[List[int]]) -> int:
        def total_steps(n: int) -> int:
            # sum over x in [1, n] of how many divisions by 4 bring x to 0
            total, lo, k = 0, 1, 1
            while lo <= n:
                hi = min(n, lo * 4 - 1)  # every x in [4^(k-1), 4^k - 1] needs k steps
                total += (hi - lo + 1) * k
                lo *= 4
                k += 1
            return total

        answer = 0
        for l, r in queries:
            s = total_steps(r) - total_steps(l - 1)
            answer += (s + 1) // 2  # each operation removes two steps
        return answer
