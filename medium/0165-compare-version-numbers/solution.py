class Solution:
    def compareVersion(self, version1: str, version2: str) -> int:
        i, j = 0, 0
        n1, n2 = len(version1), len(version2)
        while i < n1 or j < n2:
            a = 0  # a missing revision counts as 0
            while i < n1 and version1[i] != ".":
                a = a * 10 + ord(version1[i]) - 48
                i += 1
            b = 0
            while j < n2 and version2[j] != ".":
                b = b * 10 + ord(version2[j]) - 48
                j += 1
            if a != b:
                return -1 if a < b else 1
            i += 1  # skip the dot
            j += 1
        return 0
