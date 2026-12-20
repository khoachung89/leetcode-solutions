from typing import List


class Solution:
    def shiftingLetters(self, s: str, shifts: List[List[int]]) -> str:
        n = len(s)
        diff = [0] * (n + 1)  # difference array of net shifts
        for start, end, direction in shifts:
            delta = 1 if direction == 1 else -1
            diff[start] += delta
            diff[end + 1] -= delta
        out = []
        run = 0
        for i, c in enumerate(s):
            run += diff[i]  # net shift applied to position i
            out.append(chr((ord(c) - 97 + run) % 26 + 97))
        return "".join(out)
