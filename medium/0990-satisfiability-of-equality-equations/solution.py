from typing import List


class Solution:
    def equationsPossible(self, equations: List[str]) -> bool:
        parent = list(range(26))

        def find(x: int) -> int:
            while parent[x] != x:
                parent[x] = parent[parent[x]]  # path halving
                x = parent[x]
            return x

        # Pass 1: every "==" merges the two letters' groups.
        for eq in equations:
            if eq[1] == "=":
                parent[find(ord(eq[0]) - 97)] = find(ord(eq[3]) - 97)
        # Pass 2: a "!=" between letters of the same group is a contradiction.
        for eq in equations:
            if eq[1] == "!" and find(ord(eq[0]) - 97) == find(ord(eq[3]) - 97):
                return False
        return True
