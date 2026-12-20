class Solution:
    def totalMoney(self, n: int) -> int:
        weeks, days = divmod(n, 7)
        # Week k (0-based) pays 28 + 7k in total; the partial week starts at weeks + 1.
        full = 28 * weeks + 7 * weeks * (weeks - 1) // 2
        partial = days * (weeks + 1) + days * (days - 1) // 2
        return full + partial
