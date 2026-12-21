class Solution:
    def maximumOddBinaryNumber(self, s: str) -> str:
        ones = s.count("1")
        # One '1' must stay in the last place (odd); the others go to the front.
        return "1" * (ones - 1) + "0" * (len(s) - ones) + "1"
