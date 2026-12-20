class Solution:
    def splitNum(self, num: int) -> int:
        digits = sorted(str(num))
        a = b = 0
        for i, ch in enumerate(digits):
            if i % 2 == 0:
                a = a * 10 + int(ch)
            else:
                b = b * 10 + int(ch)
        return a + b
