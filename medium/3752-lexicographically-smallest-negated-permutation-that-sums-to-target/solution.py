from typing import List


class Solution:
    def lexSmallestNegatedPerm(self, n: int, target: int) -> List[int]:
        total = n * (n + 1) // 2
        diff = total - target
        # Negating a set N changes the sum by -2 * sum(N), so sum(N) must be diff / 2.
        if diff < 0 or diff > 2 * total or diff % 2 == 1:
            return []
        rem = diff // 2
        negated = [False] * (n + 1)
        neg = []
        # Take the largest values first: each step makes the next element as small as possible.
        for v in range(n, 0, -1):
            if rem == 0:
                break
            if v <= rem:
                negated[v] = True
                neg.append(-v)
                rem -= v
        pos = [v for v in range(1, n + 1) if not negated[v]]
        return neg + pos
