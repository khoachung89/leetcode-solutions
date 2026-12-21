class Solution:
    def countBinaryPalindromes(self, n: int) -> int:
        if n == 0:
            return 1
        L = n.bit_length()
        ans = 1  # the number 0
        # palindromes with fewer bits: the first half (leading bit 1) decides them
        for length in range(1, L):
            ans += 1 << ((length + 1) // 2 - 1)
        # palindromes with exactly L bits: count first halves below n's first half
        half = (L + 1) // 2
        prefix = n >> (L - half)
        ans += prefix - (1 << (half - 1))
        # n's own first half: mirror it and compare
        pal = prefix
        rest = prefix >> (L % 2)  # the middle bit is not mirrored for odd L
        for _ in range(L // 2):
            pal = (pal << 1) | (rest & 1)
            rest >>= 1
        if pal <= n:
            ans += 1
        return ans
