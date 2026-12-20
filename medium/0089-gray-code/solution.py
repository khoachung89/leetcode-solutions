from typing import List


class Solution:
    def grayCode(self, n: int) -> List[int]:
        # The i-th reflected binary Gray code is i XOR (i >> 1).
        return [i ^ (i >> 1) for i in range(1 << n)]
