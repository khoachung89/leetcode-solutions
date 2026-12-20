from collections import deque
from typing import List


class Solution:
    def movesToStamp(self, stamp: str, target: str) -> List[int]:
        # Work backwards: the last stamp leaves a window that equals stamp exactly. Turning its
        # letters into wildcards ('?') may make more windows match, and so on. If every letter
        # can be erased, the erasing order reversed is a valid stamping order.
        m, n = len(stamp), len(target)
        w = n - m + 1  # number of windows
        # todo[i]: letters of window i that still differ from stamp and are not erased yet
        todo = [sum(target[i + k] != stamp[k] for k in range(m)) for i in range(w)]
        erased = [False] * n
        queue = deque()
        moves = []

        def take(i):  # window i now matches: stamp it last, erase its letters
            moves.append(i)
            for p in range(i, i + m):
                if not erased[p]:
                    erased[p] = True
                    queue.append(p)

        for i in range(w):
            if todo[i] == 0:
                take(i)
        while queue:
            p = queue.popleft()
            # every window covering p that had a mismatch at p loses that mismatch
            for i in range(max(0, p - m + 1), min(w - 1, p) + 1):
                if target[p] != stamp[p - i]:
                    todo[i] -= 1
                    if todo[i] == 0:
                        take(i)
        return moves[::-1] if all(erased) else []
