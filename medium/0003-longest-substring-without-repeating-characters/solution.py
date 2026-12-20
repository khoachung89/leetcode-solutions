class Solution:
    def lengthOfLongestSubstring(self, s: str) -> int:
        last = {}  # char -> last index where it appeared
        best = left = 0
        for right, ch in enumerate(s):
            # If ch repeats inside the window, move the left edge past its old position.
            if last.get(ch, -1) >= left:
                left = last[ch] + 1
            last[ch] = right
            best = max(best, right - left + 1)
        return best
