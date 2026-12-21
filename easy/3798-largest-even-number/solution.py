class Solution:
    def largestEven(self, s: str) -> str:
        # keep everything up to the last '2'; any other choice is shorter or smaller
        return s[: s.rfind("2") + 1]
