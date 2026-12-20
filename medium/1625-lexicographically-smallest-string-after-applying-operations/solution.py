from collections import deque


class Solution:
    def findLexSmallestString(self, s: str, a: int, b: int) -> str:
        n = len(s)
        seen = {s}
        queue = deque([s])
        best = s
        while queue:
            cur = queue.popleft()
            if cur < best:
                best = cur
            # operation 1: add a to every odd index (digits wrap around 9 -> 0)
            added = "".join(
                str((int(ch) + a) % 10) if i % 2 else ch for i, ch in enumerate(cur)
            )
            # operation 2: rotate right by b
            rotated = cur[n - b:] + cur[: n - b]
            for nxt in (added, rotated):
                if nxt not in seen:
                    seen.add(nxt)
                    queue.append(nxt)
        return best
