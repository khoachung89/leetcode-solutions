class Solution:
    def minimizeXor(self, num1: int, num2: int) -> int:
        need = bin(num2).count("1")
        x = 0
        # Copy num1's highest set bits first: each one cancels a 1 in the XOR.
        for bit in range(30, -1, -1):
            if need == 0:
                break
            if num1 >> bit & 1:
                x |= 1 << bit
                need -= 1
        # Any bits still needed go to the lowest positions that are 0 in x.
        bit = 0
        while need > 0:
            if not x >> bit & 1:
                x |= 1 << bit
                need -= 1
            bit += 1
        return x
