class Solution:
    def numSteps(self, s: str) -> int:
        steps = 0
        carry = 0
        # Walk from the lowest bit up to (but not including) the leading 1.
        for i in range(len(s) - 1, 0, -1):
            bit = int(s[i]) + carry
            if bit == 1:
                # Odd: add 1 (leaves a 0 and a carry), then divide.
                steps += 2
                carry = 1
            else:
                # Even (bit 0, or 1 + carry = 2 which leaves 0 and keeps the carry): divide.
                steps += 1
        # The leading 1 plus a pending carry becomes "10": one more division.
        return steps + carry
