class Solution:
    def smallestGoodBase(self, n: str) -> str:
        num = int(n)
        # m = number of digits minus one; more digits means a smaller base
        for m in range(num.bit_length() - 1, 1, -1):
            lo, hi = 2, int(num ** (1.0 / m)) + 1
            while lo <= hi:
                k = (lo + hi) // 2
                cmp = self._compare(k, m, num)
                if cmp == 0:
                    return str(k)
                if cmp < 0:
                    lo = k + 1
                else:
                    hi = k - 1
        return str(num - 1)  # "11" in base n - 1 always works

    @staticmethod
    def _compare(k: int, m: int, num: int) -> int:
        """Sign of (1 + k + ... + k^m) - num, stopping early once the sum passes num."""
        total, power = 1, 1
        for _ in range(m):
            power *= k
            total += power
            if total > num:
                return 1
        return 0 if total == num else -1
