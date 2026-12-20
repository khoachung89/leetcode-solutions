from typing import List


class Solution:
    def dieSimulator(self, n: int, rollMax: List[int]) -> int:
        MOD = 1_000_000_007
        # run[f][k]: sequences of the current length whose last k + 1 rolls are face f
        # (and the roll before them, if any, is a different face)
        run = [[0] * rollMax[f] for f in range(6)]
        for f in range(6):
            run[f][0] = 1
        for _ in range(n - 1):
            total = sum(sum(r) for r in run) % MOD
            nxt = []
            for f in range(6):
                ending_in_f = sum(run[f]) % MOD
                row = [0] * rollMax[f]
                row[0] = (total - ending_in_f) % MOD  # start a new run of f
                for k in range(1, rollMax[f]):
                    row[k] = run[f][k - 1]  # extend an existing run of f
                nxt.append(row)
            run = nxt
        return sum(sum(r) for r in run) % MOD
