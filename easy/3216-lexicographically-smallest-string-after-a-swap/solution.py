class Solution:
    def getSmallestString(self, s: str) -> str:
        chars = list(s)
        for i in range(len(chars) - 1):
            a, b = chars[i], chars[i + 1]
            # the earliest improvable position wins: same parity and a larger digit before a smaller one
            if (ord(a) - ord(b)) % 2 == 0 and a > b:
                chars[i], chars[i + 1] = b, a
                break
        return "".join(chars)
