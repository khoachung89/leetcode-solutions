class Solution:
    def splitString(self, s: str) -> bool:
        n = len(s)

        def rest_fits(i: int, prev: int) -> bool:
            # Can s[i:] be split into prev - 1, prev - 2, ...?
            if i == n:
                return True
            want = prev - 1
            val = 0
            for j in range(i, n):
                val = val * 10 + int(s[j])
                if val > want:  # digits only make it larger
                    break
                if val == want and rest_fits(j + 1, val):
                    return True
            return False

        first = 0
        for j in range(n - 1):  # the first piece cannot be the whole string
            first = first * 10 + int(s[j])
            if rest_fits(j + 1, first):
                return True
        return False
