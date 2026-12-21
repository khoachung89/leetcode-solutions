class Solution:
    def getEncryptedString(self, s: str, k: int) -> str:
        n = len(s)
        k %= n  # shifting by n changes nothing
        # position i takes the character k steps further on, wrapping around: a left rotation by k
        return s[k:] + s[:k]
