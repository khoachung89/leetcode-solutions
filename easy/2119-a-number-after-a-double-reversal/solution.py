class Solution:
    def isSameAfterReversals(self, num: int) -> bool:
        # Only trailing zeros are lost by a reversal; 0 itself has none to lose.
        return num == 0 or num % 10 != 0
