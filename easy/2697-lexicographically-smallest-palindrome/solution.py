class Solution:
    def makeSmallestPalindrome(self, s: str) -> str:
        chars = list(s)
        i, j = 0, len(chars) - 1
        while i < j:
            # One change fixes a mismatched pair; keep the smaller letter.
            smaller = min(chars[i], chars[j])
            chars[i] = chars[j] = smaller
            i += 1
            j -= 1
        return "".join(chars)
