class Solution:
    def gcdOfStrings(self, str1: str, str2: str) -> str:
        # Both strings are repeats of one common block exactly when the two
        # concatenation orders agree; that block then has length gcd(len1, len2).
        if str1 + str2 != str2 + str1:
            return ""
        a, b = len(str1), len(str2)
        while b:
            a, b = b, a % b
        return str1[:a]
