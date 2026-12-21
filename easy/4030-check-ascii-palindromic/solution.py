class Solution:
    def isPalindromic(self, s: str) -> bool:
        def reverse8(x: int) -> int:
            r = 0
            for _ in range(8):
                r = (r << 1) | (x & 1)
                x >>= 1
            return r

        # Mirroring the bit string maps the byte of s[i] to the reversed byte of s[n-1-i].
        i, j = 0, len(s) - 1
        while i <= j:
            if ord(s[i]) != reverse8(ord(s[j])):
                return False
            i += 1
            j -= 1
        return True
