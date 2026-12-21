class Solution:
    def zigZagArrays(self, n: int, l: int, r: int) -> int:
        MOD = 10**9 + 7
        m = r - l + 1
        # One step of the up-only recurrence (see part I): up'[v] = sum of up[w] for w >= m - v.
        # As a matrix: M[v][w] = 1 when v + w >= m.
        mat = [[1 if v + w >= m else 0 for w in range(m)] for v in range(m)]

        def mul_mat(a, b):
            bt = list(zip(*b))
            return [[sum(x * y for x, y in zip(row, col)) % MOD for col in bt] for row in a]

        def mul_vec(a, vec):
            return [sum(x * y for x, y in zip(row, vec)) % MOD for row in a]

        vec = list(range(m))  # length 2
        e = n - 2
        while e:
            if e & 1:
                vec = mul_vec(mat, vec)
            e >>= 1
            if e:
                mat = mul_mat(mat, mat)
        return 2 * sum(vec) % MOD
