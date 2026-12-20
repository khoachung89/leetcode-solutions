import math
from typing import List


class Solution:
    def constructRectangle(self, area: int) -> List[int]:
        w = math.isqrt(area)  # widest width that is not larger than the length
        while area % w != 0:
            w -= 1
        return [area // w, w]
