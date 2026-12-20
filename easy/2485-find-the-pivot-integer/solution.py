from math import isqrt


class Solution:
    def pivotInteger(self, n: int) -> int:
        # 1 + ... + x == x + ... + n  <=>  x * x == n * (n + 1) / 2
        total = n * (n + 1) // 2
        x = isqrt(total)
        return x if x * x == total else -1
