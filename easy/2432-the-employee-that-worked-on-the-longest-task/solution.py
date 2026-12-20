from typing import List


class Solution:
    def hardestWorker(self, n: int, logs: List[List[int]]) -> int:
        best_id, best_len = -1, -1
        prev = 0
        for emp, leave in logs:
            length = leave - prev
            if length > best_len or (length == best_len and emp < best_id):
                best_id, best_len = emp, length
            prev = leave
        return best_id
