class Solution:
    def strStr(self, haystack: str, needle: str) -> int:
        m = len(needle)
        # lps[i]: length of the longest proper prefix of needle[:i+1] that is also its suffix
        lps = [0] * m
        k = 0
        for i in range(1, m):
            while k and needle[i] != needle[k]:
                k = lps[k - 1]
            if needle[i] == needle[k]:
                k += 1
            lps[i] = k
        # scan the haystack, k = how many needle chars currently match
        k = 0
        for i, ch in enumerate(haystack):
            while k and ch != needle[k]:
                k = lps[k - 1]
            if ch == needle[k]:
                k += 1
            if k == m:
                return i - m + 1
        return -1
