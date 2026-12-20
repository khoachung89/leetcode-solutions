class Solution:
    def numberOfCuts(self, n: int) -> int:
        if n == 1:
            return 0  # the whole circle is already one slice
        # A diameter makes two slices at once; an odd count needs radius cuts only.
        return n // 2 if n % 2 == 0 else n
