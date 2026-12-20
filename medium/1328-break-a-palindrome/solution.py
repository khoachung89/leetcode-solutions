class Solution:
    def breakPalindrome(self, palindrome: str) -> str:
        n = len(palindrome)
        if n == 1:
            return ""  # every single character is a palindrome
        chars = list(palindrome)
        # Only the first half matters: changing the middle of an odd length keeps it a palindrome.
        for i in range(n // 2):
            if chars[i] != "a":
                chars[i] = "a"
                return "".join(chars)
        # The first half is all 'a' (so the whole string is, except maybe the middle).
        chars[-1] = "b"
        return "".join(chars)
