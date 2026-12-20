class Solution:
    def isInterleave(self, s1: str, s2: str, s3: str) -> bool:
        m, n = len(s1), len(s2)
        if m + n != len(s3):
            return False
        # ok[j] for the current i: can s1[:i] and s2[:j] form s3[:i+j]?
        ok = [False] * (n + 1)
        for i in range(m + 1):
            for j in range(n + 1):
                if i == 0 and j == 0:
                    ok[j] = True
                    continue
                c = s3[i + j - 1]
                from_s1 = i > 0 and ok[j] and s1[i - 1] == c  # ok[j] still holds row i-1
                from_s2 = j > 0 and ok[j - 1] and s2[j - 1] == c  # ok[j-1] already holds row i
                ok[j] = from_s1 or from_s2
        return ok[n]
