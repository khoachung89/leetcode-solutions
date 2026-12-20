class Solution:
    def checkPalindromeFormation(self, a: str, b: str) -> bool:
        def is_pal(s: str, i: int, j: int) -> bool:
            while i < j and s[i] == s[j]:
                i += 1
                j -= 1
            return i >= j

        def works(x: str, y: str) -> bool:
            # Try x's prefix + y's suffix: match x from the left against y from the right.
            i, j = 0, len(x) - 1
            while i < j and x[i] == y[j]:
                i += 1
                j -= 1
            # The unmatched middle x[i..j] or y[i..j] must itself be a palindrome.
            return is_pal(x, i, j) or is_pal(y, i, j)

        return works(a, b) or works(b, a)
