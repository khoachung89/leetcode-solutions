class Solution:
    def getLeastFrequentDigit(self, n: int) -> int:
        freq = [0] * 10
        while n > 0:
            freq[n % 10] += 1
            n //= 10
        best = -1
        for d in range(10):  # ascending, so ties keep the smaller digit
            if freq[d] > 0 and (best == -1 or freq[d] < freq[best]):
                best = d
        return best
