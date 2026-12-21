class Solution:
    def isBalanced(self, num: str) -> bool:
        diff = 0
        for i, ch in enumerate(num):
            d = ord(ch) - 48
            diff += d if i % 2 == 0 else -d
        return diff == 0
