class Solution:
    def maxScore(self, s: str) -> int:
        ones_right = s.count("1")  # ones in the right part (starts as the whole string)
        zeros_left = 0
        best = 0
        for ch in s[:-1]:  # the cut goes after this character; both parts stay non-empty
            if ch == "0":
                zeros_left += 1
            else:
                ones_right -= 1
            best = max(best, zeros_left + ones_right)
        return best
