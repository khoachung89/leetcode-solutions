from typing import List


class Solution:
    def shiftingLetters(self, s: str, shifts: List[int]) -> str:
        out = [""] * len(s)
        total = 0  # sum of shifts[i:] modulo 26
        for i in range(len(s) - 1, -1, -1):
            total = (total + shifts[i]) % 26
            out[i] = chr((ord(s[i]) - 97 + total) % 26 + 97)
        return "".join(out)
