class Solution:
    def toHex(self, num: int) -> str:
        if num == 0:
            return "0"
        digits = "0123456789abcdef"
        x = num & 0xFFFFFFFF  # 32-bit two's complement view
        out = []
        while x:
            out.append(digits[x & 15])
            x >>= 4
        return "".join(reversed(out))
