class Solution:
    def getSum(self, a: int, b: int) -> int:
        mask = 0xFFFFFFFF  # emulate 32-bit registers; Python ints are unbounded
        a &= mask
        b &= mask
        while b:
            carry = ((a & b) << 1) & mask  # positions that produce a carry
            a = a ^ b  # sum without the carries
            b = carry
        # Reinterpret the 32-bit pattern as a signed value.
        return a if a <= 0x7FFFFFFF else ~(a ^ mask)
