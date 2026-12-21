from typing import List


class Solution:
    def decimalRepresentation(self, n: int) -> List[int]:
        parts = []
        place = 1
        while n > 0:
            digit = n % 10
            if digit:
                parts.append(digit * place)
            n //= 10
            place *= 10
        parts.reverse()
        return parts
