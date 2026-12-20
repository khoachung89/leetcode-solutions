class Solution:
    def countNumbersWithUniqueDigits(self, n: int) -> int:
        total = 1  # the number 0
        count = 9  # 1-digit numbers 1..9
        for length in range(1, n + 1):
            total += count
            # The next digit can be any of the 10 - length digits not used yet.
            count *= 10 - length
        return total
