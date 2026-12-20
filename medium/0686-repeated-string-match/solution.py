class Solution:
    def repeatedStringMatch(self, a: str, b: str) -> int:
        n, m = len(a), len(b)
        # Failure function (KMP) of the pattern b.
        fail = [0] * m
        k = 0
        for i in range(1, m):
            while k and b[i] != b[k]:
                k = fail[k - 1]
            if b[i] == b[k]:
                k += 1
            fail[i] = k
        # Any match must start inside the first copy of a, so it ends within
        # n + m characters of the infinite string a + a + a + ...
        j = 0
        for i in range(n + m):
            c = a[i % n]
            while j and c != b[j]:
                j = fail[j - 1]
            if c == b[j]:
                j += 1
            if j == m:  # match ends at index i
                return i // n + 1  # copies needed to reach index i
        return -1
