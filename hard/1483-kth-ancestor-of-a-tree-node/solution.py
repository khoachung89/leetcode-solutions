from typing import List


class TreeAncestor:
    def __init__(self, n: int, parent: List[int]):
        self.levels = max(1, n.bit_length())
        # up[j][v]: ancestor 2^j steps above v, or -1
        self.up = [parent[:]]
        for j in range(1, self.levels):
            prev = self.up[-1]
            self.up.append([-1 if prev[v] == -1 else prev[prev[v]] for v in range(n)])

    def getKthAncestor(self, node: int, k: int) -> int:
        j = 0
        while k and node != -1:
            if j >= self.levels:
                return -1  # k is larger than any possible depth
            if k & 1:
                node = self.up[j][node]  # take the jump for this set bit of k
            k >>= 1
            j += 1
        return node
