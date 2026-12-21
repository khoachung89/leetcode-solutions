class Solution:
    def minAnagramLength(self, s: str) -> int:
        n = len(s)

        def works(d: int) -> bool:
            first = [0] * 26
            for ch in s[:d]:
                first[ord(ch) - 97] += 1
            for start in range(d, n, d):
                cur = [0] * 26
                for ch in s[start:start + d]:
                    cur[ord(ch) - 97] += 1
                if cur != first:
                    return False
            return True

        for d in range(1, n + 1):
            if n % d == 0 and works(d):
                return d
        return n
