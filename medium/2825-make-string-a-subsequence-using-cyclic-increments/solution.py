class Solution:
    def canMakeSubsequence(self, str1: str, str2: str) -> bool:
        j = 0
        m = len(str2)
        for c in str1:
            if j == m:
                break
            want = str2[j]
            # Match as is, or after one cyclic increment ('z' becomes 'a').
            nxt = chr((ord(c) - 97 + 1) % 26 + 97)
            if c == want or nxt == want:
                j += 1
        return j == m
