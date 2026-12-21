class Solution:
    def countSymmetricIntegers(self, low: int, high: int) -> int:
        count = 0
        for x in range(low, high + 1):
            s = str(x)
            n = len(s)
            if n % 2 == 1:
                continue
            half = n // 2
            diff = sum(ord(s[i]) - ord(s[i + half]) for i in range(half))
            if diff == 0:
                count += 1
        return count
