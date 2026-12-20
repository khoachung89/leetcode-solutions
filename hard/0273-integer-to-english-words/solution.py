class Solution:
    BELOW_20 = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine",
                "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen",
                "Seventeen", "Eighteen", "Nineteen"]
    TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"]
    SCALES = ["", "Thousand", "Million", "Billion"]

    def numberToWords(self, num: int) -> str:
        if num == 0:
            return "Zero"
        words = []
        scale = 0
        while num > 0:
            group = num % 1000  # the lowest three digits
            if group:
                part = self._below_1000(group)
                if self.SCALES[scale]:
                    part.append(self.SCALES[scale])
                words = part + words
            num //= 1000
            scale += 1
        return " ".join(words)

    def _below_1000(self, n: int) -> list:
        out = []
        if n >= 100:
            out += [self.BELOW_20[n // 100], "Hundred"]
            n %= 100
        if n >= 20:
            out.append(self.TENS[n // 10])
            n %= 10
        if n:
            out.append(self.BELOW_20[n])
        return out
