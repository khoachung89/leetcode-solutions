class Solution:
    def totalWaviness(self, num1: int, num2: int) -> int:
        total = 0
        for x in range(num1, num2 + 1):
            d = str(x)
            # only inner digits can be peaks or valleys
            for i in range(1, len(d) - 1):
                if (d[i] > d[i - 1] and d[i] > d[i + 1]) or (d[i] < d[i - 1] and d[i] < d[i + 1]):
                    total += 1
        return total
