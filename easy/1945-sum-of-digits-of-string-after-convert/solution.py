class Solution:
    def getLucky(self, s: str, k: int) -> int:
        # first transform: add the digits of each letter's position directly
        total = 0
        for ch in s:
            v = ord(ch) - 96
            total += v // 10 + v % 10
        for _ in range(k - 1):
            nxt = 0
            while total:
                nxt += total % 10
                total //= 10
            total = nxt
        return total
