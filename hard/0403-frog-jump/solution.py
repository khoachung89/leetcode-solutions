from typing import List


class Solution:
    def canCross(self, stones: List[int]) -> bool:
        jumps = {s: set() for s in stones}  # stone -> sizes of jumps that landed there
        jumps[stones[0]].add(0)
        last = stones[-1]
        for s in stones:
            for k in jumps[s]:
                for step in (k - 1, k, k + 1):
                    if step > 0 and s + step in jumps:
                        if s + step == last:
                            return True
                        jumps[s + step].add(step)
        return len(stones) == 1
