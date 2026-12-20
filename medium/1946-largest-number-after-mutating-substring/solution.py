from typing import List


class Solution:
    def maximumNumber(self, num: str, change: List[int]) -> str:
        digits = list(num)
        n = len(digits)
        i = 0
        # skip digits that the mapping cannot improve
        while i < n and change[int(digits[i])] <= int(digits[i]):
            i += 1
        # mutate while the mapping does not make the digit smaller
        while i < n and change[int(digits[i])] >= int(digits[i]):
            digits[i] = str(change[int(digits[i])])
            i += 1
        return "".join(digits)
