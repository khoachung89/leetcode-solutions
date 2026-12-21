from typing import List, Optional, Tuple

Time = Optional[Tuple[int, int]]  # exact time num/den with den > 0; None = never


def _le(a: Time, b: Time) -> bool:
    if b is None:
        return True
    if a is None:
        return False
    return a[0] * b[1] <= b[0] * a[1]


class Solution:
    def countGroups(self, position: List[int], speed: List[int], distance: int) -> int:
        n = len(position)
        absorbed: List[Time] = [None] * n  # time robot i joins the group ahead of it
        stack: List[int] = []  # alive-chain to the right: top is nearest, absorb times increase downwards
        for i in range(n - 1, -1, -1):
            p, v = position[i], speed[i]
            start: Time = (0, 1)
            hit: Time = None
            while stack:
                j = stack[-1]
                end = absorbed[j]  # j leads the group ahead during [start, end]
                gap0 = position[j] - p - distance  # gap(t) - distance = gap0 + (speed[j] - v) * t
                if gap0 * start[1] + (speed[j] - v) * start[0] <= 0:
                    hit = start
                elif v > speed[j]:
                    t = (gap0, v - speed[j])
                    if _le(t, end):
                        hit = t
                if hit is not None:
                    if end is not None and _le(end, hit):
                        stack.pop()  # j disappears at the same moment
                    break
                stack.pop()  # j is gone before robot i reaches it
                start = end
            absorbed[i] = hit
            if hit is None:
                stack.clear()  # robot i blocks everyone behind from seeing further
            stack.append(i)
        return sum(1 for t in absorbed if t is None)
