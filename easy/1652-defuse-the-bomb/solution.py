from typing import List


class Solution:
    def decrypt(self, code: List[int], k: int) -> List[int]:
        n = len(code)
        res = [0] * n
        if k == 0:
            return res
        # window [start, end] relative to index 0, taken circularly
        start, end = (1, k) if k > 0 else (n + k, n - 1)
        window = sum(code[j % n] for j in range(start, end + 1))
        for i in range(n):
            res[i] = window
            window -= code[start % n]
            start += 1
            end += 1
            window += code[end % n]
        return res
