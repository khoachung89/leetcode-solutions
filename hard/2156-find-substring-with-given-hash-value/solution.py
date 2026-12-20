class Solution:
    def subStrHash(self, s: str, power: int, modulo: int, k: int, hashValue: int) -> str:
        n = len(s)
        pk = pow(power, k, modulo)  # weight of the character that leaves the window
        h = 0
        best = n - k
        # Slide the window from right to left: new char enters with weight 1,
        # every other char's weight is multiplied by power.
        for i in range(n - 1, -1, -1):
            h = (h * power + ord(s[i]) - 96) % modulo
            if i + k < n:
                h = (h - (ord(s[i + k]) - 96) * pk) % modulo
            if i + k <= n and h == hashValue:
                best = i
        return s[best:best + k]
