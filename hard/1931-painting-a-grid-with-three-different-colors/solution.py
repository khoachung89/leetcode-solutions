class Solution:
    def colorTheGrid(self, m: int, n: int) -> int:
        MOD = 10**9 + 7

        # Every valid colouring of one column of height m (no two vertical neighbours equal).
        cols = []

        def build(col):
            if len(col) == m:
                cols.append(tuple(col))
                return
            for c in range(3):
                if not col or col[-1] != c:
                    col.append(c)
                    build(col)
                    col.pop()

        build([])
        k = len(cols)
        # Two columns may stand side by side when no row repeats a colour.
        nxt = [[j for j in range(k) if all(a != b for a, b in zip(cols[i], cols[j]))] for i in range(k)]

        ways = [1] * k  # first column
        for _ in range(n - 1):
            new = [0] * k
            for i in range(k):
                if ways[i]:
                    for j in nxt[i]:
                        new[j] += ways[i]
            ways = [w % MOD for w in new]
        return sum(ways) % MOD
