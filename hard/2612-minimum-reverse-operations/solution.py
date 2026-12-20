from collections import deque
from typing import List


class Solution:
    def minReverseOperations(self, n: int, p: int, banned: List[int], k: int) -> List[int]:
        # nxt[j]: points towards the smallest index >= j, of j's parity, not yet
        # visited. n and n + 1 are sentinels that are never removed.
        nxt = list(range(n + 2))

        def find(j: int) -> int:
            root = j
            while nxt[root] != root:
                root = nxt[root]
            while nxt[j] != root:  # path compression
                nxt[j], j = root, nxt[j]
            return root

        def remove(j: int) -> None:
            nxt[j] = j + 2

        ans = [-1] * n
        ans[p] = 0
        remove(p)
        for b in banned:
            remove(b)

        queue = deque([p])
        while queue:
            i = queue.popleft()
            # window start s in [max(0, i-k+1), min(i, n-k)] sends i to 2s + k - 1 - i
            lo = 2 * max(0, i - k + 1) + k - 1 - i
            hi = 2 * min(i, n - k) + k - 1 - i
            j = find(lo)
            while j <= hi:
                ans[j] = ans[i] + 1
                queue.append(j)
                remove(j)
                j = find(j + 2)
        return ans
