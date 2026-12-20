from typing import List


class Solution:
    def friendRequests(self, n: int, restrictions: List[List[int]], requests: List[List[int]]) -> List[bool]:
        parent = list(range(n))

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]  # path halving
                x = parent[x]
            return x

        result = []
        for u, v in requests:
            ru, rv = find(u), find(v)
            if ru == rv:
                result.append(True)  # already in the same group
                continue
            ok = True
            # Merging ru and rv is forbidden if some restricted pair would end up together.
            for x, y in restrictions:
                rx, ry = find(x), find(y)
                if (rx == ru and ry == rv) or (rx == rv and ry == ru):
                    ok = False
                    break
            if ok:
                parent[ru] = rv
            result.append(ok)
        return result
