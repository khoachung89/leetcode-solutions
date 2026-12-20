from typing import List


class Solution:
    def validUtf8(self, data: List[int]) -> bool:
        pending = 0  # continuation bytes still expected
        for b in data:
            b &= 0xFF
            if pending:
                if b >> 6 != 0b10:
                    return False
                pending -= 1
            elif b >> 7 == 0:
                pending = 0
            elif b >> 5 == 0b110:
                pending = 1
            elif b >> 4 == 0b1110:
                pending = 2
            elif b >> 3 == 0b11110:
                pending = 3
            else:
                return False
        return pending == 0
