class Solution:
    def maximumLengthSubstring(self, s: str) -> int:
        count = [0] * 26
        best = left = 0
        for right, ch in enumerate(s):
            c = ord(ch) - 97
            count[c] += 1
            while count[c] > 2:  # only the new character can be over the limit
                count[ord(s[left]) - 97] -= 1
                left += 1
            best = max(best, right - left + 1)
        return best
