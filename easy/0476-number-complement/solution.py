class Solution:
    def findComplement(self, num: int) -> int:
        mask = 1
        while mask < num:  # all ones, as wide as num
            mask = (mask << 1) | 1
        return num ^ mask
