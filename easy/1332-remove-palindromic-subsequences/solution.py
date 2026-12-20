class Solution:
    def removePalindromeSub(self, s: str) -> int:
        if not s:
            return 0
        # Only 'a' and 'b' occur: all the a's form one palindromic subsequence, all the b's another.
        i, j = 0, len(s) - 1
        while i < j:
            if s[i] != s[j]:
                return 2
            i += 1
            j -= 1
        return 1
