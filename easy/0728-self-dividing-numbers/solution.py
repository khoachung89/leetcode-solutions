from typing import List


class Solution:
    def selfDividingNumbers(self, left: int, right: int) -> List[int]:
        def ok(x: int) -> bool:
            y = x
            while y:
                d = y % 10
                if d == 0 or x % d:
                    return False
                y //= 10
            return True

        return [x for x in range(left, right + 1) if ok(x)]
