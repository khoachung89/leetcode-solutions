class Solution:
    def removeTrailingZeros(self, num: str) -> str:
        end = len(num)
        while end > 0 and num[end - 1] == "0":
            end -= 1
        return num[:end]
