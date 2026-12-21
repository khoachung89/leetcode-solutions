class Solution:
    def differenceOfSums(self, n: int, m: int) -> int:
        total = n * (n + 1) // 2           # 1 + 2 + ... + n
        k = n // m                          # multiples of m: m, 2m, ..., km
        divisible = m * k * (k + 1) // 2
        return total - 2 * divisible        # (total - divisible) - divisible
