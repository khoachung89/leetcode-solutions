class Solution:
    def theMaximumAchievableX(self, num: int, t: int) -> int:
        # each operation moves x down by one and num up by one: the gap closes by 2
        return num + 2 * t
