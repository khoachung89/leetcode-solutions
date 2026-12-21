from itertools import accumulate


class Solution:
    def zigZagArrays(self, n: int, l: int, r: int) -> int:
        MOD = 10**9 + 7
        m = r - l + 1
        # up[v]: arrays whose last step went up and ended on value l + v.
        # By the mirror v -> m-1-v, the "last step went down" counts are up reversed,
        # so up'[v] = sum of down[u] for u < v = sum of up[w] for w >= m - v.
        up = list(range(m))  # length 2: v choices for the smaller first value
        for _ in range(n - 2):
            tail = list(accumulate(reversed(up)))  # tail[t] = sum of the last t+1 values
            up = [0] + [x % MOD for x in tail[:m - 1]]
        return 2 * sum(up) % MOD
