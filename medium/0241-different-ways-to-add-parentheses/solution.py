from functools import lru_cache
from typing import List


class Solution:
    def diffWaysToCompute(self, expression: str) -> List[int]:
        # Tokenise into numbers and operators: nums[0] op[0] nums[1] op[1] ... nums[k].
        nums, ops = [], []
        i = 0
        while i < len(expression):
            if expression[i].isdigit():
                j = i
                while j < len(expression) and expression[j].isdigit():
                    j += 1
                nums.append(int(expression[i:j]))
                i = j
            else:
                ops.append(expression[i])
                i += 1

        @lru_cache(maxsize=None)
        def solve(lo: int, hi: int) -> tuple:
            # All values of the sub-expression nums[lo..hi] under every bracketing.
            if lo == hi:
                return (nums[lo],)
            out = []
            for k in range(lo, hi):  # ops[k] is the last operator applied
                for a in solve(lo, k):
                    for b in solve(k + 1, hi):
                        if ops[k] == "+":
                            out.append(a + b)
                        elif ops[k] == "-":
                            out.append(a - b)
                        else:
                            out.append(a * b)
            return tuple(out)

        return list(solve(0, len(nums) - 1))
