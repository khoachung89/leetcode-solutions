from typing import List


class Solution:
    def beautifulArray(self, n: int) -> List[int]:
        # If a is beautiful, so are 2a - 1 (all odd) and 2a (all even): an affine map keeps
        # "no middle average". Odd half followed by even half stays beautiful, because an
        # odd + even sum is odd and cannot be twice any integer.
        res = [1]
        while len(res) < n:
            res = [2 * x - 1 for x in res if 2 * x - 1 <= n] + [2 * x for x in res if 2 * x <= n]
        return res
