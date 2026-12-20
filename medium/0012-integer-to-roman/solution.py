class Solution:
    def intToRoman(self, num: int) -> str:
        # Every symbol value, including the six subtractive pairs, largest first.
        values = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1]
        symbols = ["M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"]
        parts = []
        for value, symbol in zip(values, symbols):
            count, num = divmod(num, value)  # take this symbol as many times as it fits
            parts.append(symbol * count)
        return "".join(parts)
