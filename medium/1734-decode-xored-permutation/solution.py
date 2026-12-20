from typing import List


class Solution:
    def decode(self, encoded: List[int]) -> List[int]:
        n = len(encoded) + 1  # always odd
        total = 0
        for v in range(1, n + 1):
            total ^= v  # perm[0] ^ perm[1] ^ ... ^ perm[n-1]
        rest = 0
        for i in range(1, n - 1, 2):
            rest ^= encoded[i]  # (perm[1]^perm[2]) ^ (perm[3]^perm[4]) ^ ... = perm[1..n-1]
        perm = [total ^ rest]
        for e in encoded:
            perm.append(perm[-1] ^ e)
        return perm
