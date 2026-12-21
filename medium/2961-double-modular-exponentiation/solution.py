from typing import List


class Solution:
    def getGoodIndices(self, variables: List[List[int]], target: int) -> List[int]:
        good = []
        for i, (a, b, c, m) in enumerate(variables):
            inner = pow(a, b, 10)  # last digit of a^b
            if pow(inner, c, m) == target:
                good.append(i)
        return good
