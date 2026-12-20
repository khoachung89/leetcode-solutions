class Solution:
    def minBitFlips(self, start: int, goal: int) -> int:
        diff = start ^ goal  # 1 exactly where the two numbers disagree
        count = 0
        while diff:
            diff &= diff - 1  # clear the lowest set bit
            count += 1
        return count
