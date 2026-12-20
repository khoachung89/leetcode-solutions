from typing import List


class Solution:
    def canReach(self, arr: List[int], start: int) -> bool:
        # BFS over indexes; each index has at most two outgoing jumps.
        n = len(arr)
        seen = [False] * n
        seen[start] = True
        queue = [start]
        for i in queue:
            if arr[i] == 0:
                return True
            for j in (i + arr[i], i - arr[i]):
                if 0 <= j < n and not seen[j]:
                    seen[j] = True
                    queue.append(j)
        return False
