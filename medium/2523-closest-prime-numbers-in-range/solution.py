from typing import List


class Solution:
    def closestPrimes(self, left: int, right: int) -> List[int]:
        # Sieve of Eratosthenes up to right.
        composite = bytearray(right + 1)
        composite[0:2] = b"\x01\x01"[: right + 1]
        i = 2
        while i * i <= right:
            if not composite[i]:
                composite[i * i :: i] = b"\x01" * len(range(i * i, right + 1, i))
            i += 1
        best = [-1, -1]
        prev = -1
        for x in range(max(left, 2), right + 1):
            if composite[x]:
                continue
            if prev != -1 and (best[0] == -1 or x - prev < best[1] - best[0]):
                best = [prev, x]
            prev = x
        return best
