from typing import List


class Solution:
    def minDeletions(self, s: str, queries: List[List[int]]) -> List[int]:
        chars = list(s)
        n = len(chars)
        tree = [0] * (n + 1)  # Fenwick tree over bad[i] = (chars[i] == chars[i+1])

        def update(i: int, delta: int) -> None:
            i += 1
            while i <= n:
                tree[i] += delta
                i += i & -i

        def prefix(i: int) -> int:  # sum of bad[0..i-1]
            total = 0
            while i > 0:
                total += tree[i]
                i -= i & -i
            return total

        def bad(i: int) -> int:
            return 1 if 0 <= i < n - 1 and chars[i] == chars[i + 1] else 0

        for i in range(n - 1):
            if bad(i):
                update(i, 1)
        out = []
        for q in queries:
            if q[0] == 1:
                j = q[1]
                before = (bad(j - 1), bad(j))
                chars[j] = "B" if chars[j] == "A" else "A"
                after = (bad(j - 1), bad(j))
                if after[0] != before[0]:
                    update(j - 1, after[0] - before[0])
                if after[1] != before[1]:
                    update(j, after[1] - before[1])
            else:
                l, r = q[1], q[2]
                out.append(prefix(r) - prefix(l))  # equal pairs (i, i+1) with l <= i < r
        return out
