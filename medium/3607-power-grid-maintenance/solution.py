from typing import List


class Solution:
    def processQueries(self, c: int, connections: List[List[int]], queries: List[List[int]]) -> List[int]:
        parent = list(range(c + 1))

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x

        for a, b in connections:
            ra, rb = find(a), find(b)
            if ra != rb:
                parent[ra] = rb

        # members of each grid in increasing id order, with a pointer that only moves
        # forward (a station never comes back online)
        members = {}
        for x in range(1, c + 1):
            members.setdefault(find(x), []).append(x)
        ptr = {r: 0 for r in members}
        offline = [False] * (c + 1)

        ans = []
        for kind, x in queries:
            if kind == 2:
                offline[x] = True
                continue
            if not offline[x]:
                ans.append(x)
                continue
            r = find(x)
            lst, p = members[r], ptr[r]
            while p < len(lst) and offline[lst[p]]:
                p += 1
            ptr[r] = p
            ans.append(lst[p] if p < len(lst) else -1)
        return ans
