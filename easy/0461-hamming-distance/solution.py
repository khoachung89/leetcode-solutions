class Solution:
    def hammingDistance(self, x: int, y: int) -> int:
        # Bits that differ are exactly the 1 bits of x XOR y; count them, clearing the lowest each time.
        z = x ^ y
        count = 0
        while z:
            z &= z - 1
            count += 1
        return count
