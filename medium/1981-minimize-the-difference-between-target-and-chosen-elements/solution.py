from typing import List


class Solution:
    def minimizeTheDifference(self, mat: List[List[int]], target: int) -> int:
        # reach[s]: some choice so far sums to s (only s <= target is kept);
        # over: the smallest reachable sum above target (larger ones never help).
        reach = [False] * (target + 1)
        reach[0] = True
        over = float("inf")
        for row in mat:
            vals = sorted(set(row))
            nxt = [False] * (target + 1)
            new_over = over + vals[0]  # extend the best over-target sum by the smallest value
            for s in range(target + 1):
                if not reach[s]:
                    continue
                for v in vals:
                    t = s + v
                    if t > target:
                        if t < new_over:
                            new_over = t
                        break  # values are sorted: the rest are larger still
                    nxt[t] = True
            reach, over = nxt, new_over
        best = over - target
        for s in range(target, -1, -1):
            if reach[s]:
                best = min(best, target - s)
                break
        return best
