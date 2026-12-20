class Solution:
    def numberOfSteps(self, num: int) -> int:
        if num == 0:
            return 0
        # Every bit costs one shift (halving); every 1 bit also costs one subtraction.
        # The top bit needs no shift after its subtraction, hence the -1.
        return num.bit_length() + bin(num).count("1") - 1
