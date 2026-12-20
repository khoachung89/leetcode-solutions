from typing import List


class Solution:
    def maximumRequests(self, n: int, requests: List[List[int]]) -> int:
        m = len(requests)
        balance = [0] * n  # net change of employees per building
        best = 0

        def dfs(i: int, taken: int) -> None:
            nonlocal best
            if taken + (m - i) <= best:  # even taking every remaining request cannot beat best
                return
            if i == m:
                if all(b == 0 for b in balance):
                    best = taken
                return
            frm, to = requests[i]
            balance[frm] -= 1
            balance[to] += 1
            dfs(i + 1, taken + 1)  # take request i
            balance[frm] += 1
            balance[to] -= 1
            dfs(i + 1, taken)  # skip request i

        dfs(0, 0)
        return best
