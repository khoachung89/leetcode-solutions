class Solution:
    def baseNeg2(self, n: int) -> str:
        if n == 0:
            return "0"
        bits = []
        while n != 0:
            bit = n & 1  # remainder 0 or 1, the same for base 2 and base -2
            bits.append(str(bit))
            n = (n - bit) // -2
        return "".join(reversed(bits))
