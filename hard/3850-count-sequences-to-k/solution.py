from typing import List

# exponents of 2, 3, 5 for the values 1..6
EXP = [(0, 0, 0), (0, 0, 0), (1, 0, 0), (0, 1, 0), (2, 0, 0), (0, 0, 1), (1, 1, 0)]


class Solution:
    def countSequences(self, nums: List[int], k: int) -> int:
        target = []
        for p in (2, 3, 5):
            e = 0
            while k % p == 0:
                k //= p
                e += 1
            target.append(e)
        if k != 1:
            return 0  # k has another prime factor
        dp = {(0, 0, 0): 1}
        for x in nums:
            a, b, c = EXP[x]
            nxt = {}
            for (p, q, r), ways in dp.items():
                for key in ((p, q, r), (p + a, q + b, r + c), (p - a, q - b, r - c)):
                    nxt[key] = nxt.get(key, 0) + ways
            dp = nxt
        return dp.get(tuple(target), 0)
