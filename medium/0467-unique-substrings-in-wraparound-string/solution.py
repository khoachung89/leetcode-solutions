class Solution:
    def findSubstringInWraproundString(self, s: str) -> int:
        # longest[c]: length of the longest valid run that ends with letter c.
        # Every valid substring is fixed by its last letter and its length, so the
        # number of distinct ones ending in c is exactly longest[c].
        longest = [0] * 26
        run = 0
        for i, ch in enumerate(s):
            if i > 0 and (ord(ch) - ord(s[i - 1])) % 26 == 1:
                run += 1
            else:
                run = 1
            c = ord(ch) - ord("a")
            longest[c] = max(longest[c], run)
        return sum(longest)
