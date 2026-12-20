class Solution:
    def numberOfWays(self, s: str) -> int:
        zeros = ones = 0      # single buildings seen so far
        zero_one = one_zero = 0  # pairs "01" and "10" seen so far
        ways = 0
        for c in s:
            if c == "0":
                ways += zero_one      # "01" + this "0" -> "010"
                one_zero += ones
                zeros += 1
            else:
                ways += one_zero      # "10" + this "1" -> "101"
                zero_one += zeros
                ones += 1
        return ways
