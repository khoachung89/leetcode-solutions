from typing import Dict, List


class Solution:
    def getKth(self, lo: int, hi: int, k: int) -> int:
        memo: Dict[int, int] = {1: 0}

        def power(x: int) -> int:
            # Walk until a known value, then fill in the path on the way back.
            path: List[int] = []
            while x not in memo:
                path.append(x)
                x = x // 2 if x % 2 == 0 else 3 * x + 1
            steps = memo[x]
            for y in reversed(path):
                steps += 1
                memo[y] = steps
            return steps

        nums = sorted(range(lo, hi + 1), key=lambda v: (power(v), v))
        return nums[k - 1]
