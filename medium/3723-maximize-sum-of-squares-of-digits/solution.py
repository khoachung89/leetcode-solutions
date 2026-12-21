class Solution:
    def maxSumOfSquares(self, num: int, sum: int) -> str:
        if sum > 9 * num:
            return ""
        nines, rest = divmod(sum, 9)
        parts = ["9" * nines]
        if rest:
            parts.append(str(rest))
        parts.append("0" * (num - nines - (1 if rest else 0)))
        return "".join(parts)
