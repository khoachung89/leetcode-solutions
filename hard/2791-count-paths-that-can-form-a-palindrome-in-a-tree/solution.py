from typing import List


class Solution:
    def countPalindromePaths(self, parent: List[int], s: str) -> int:
        n = len(parent)
        children = [[] for _ in range(n)]
        for v in range(1, n):
            children[parent[v]].append(v)
        # mask[v] = parity of each letter on the path root -> v
        mask = [0] * n
        order = [0]
        for u in order:  # BFS: parents are handled before their children
            for v in children[u]:
                mask[v] = mask[u] ^ (1 << (ord(s[v]) - 97))
                order.append(v)
        seen = {}
        result = 0
        for m in mask:
            # Pair with earlier nodes whose mask differs in at most one bit.
            result += seen.get(m, 0)
            for b in range(26):
                result += seen.get(m ^ (1 << b), 0)
            seen[m] = seen.get(m, 0) + 1
        return result
