from typing import List


class Solution:
    def createSortedArray(self, instructions: List[int]) -> int:
        MOD = 10**9 + 7
        size = max(instructions)
        tree = [0] * (size + 1)  # Fenwick tree over values 1..size

        def add(i: int) -> None:
            while i <= size:
                tree[i] += 1
                i += i & -i

        def prefix(i: int) -> int:  # how many inserted values are <= i
            s = 0
            while i > 0:
                s += tree[i]
                i -= i & -i
            return s

        cost = 0
        for inserted, x in enumerate(instructions):
            less = prefix(x - 1)
            greater = inserted - prefix(x)
            cost += min(less, greater)
            add(x)
        return cost % MOD
