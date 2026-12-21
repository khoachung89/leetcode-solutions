class Solution:
    def digitFrequencyScore(self, n: int) -> int:
        # summing d * freq(d) over distinct digits is just the sum of all digits
        score = 0
        while n > 0:
            score += n % 10
            n //= 10
        return score
