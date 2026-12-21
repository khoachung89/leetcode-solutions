from collections import Counter
from typing import List


class Solution:
    def totalNumbers(self, digits: List[int]) -> int:
        have = Counter(digits)
        count = 0
        for num in range(100, 1000, 2):
            need = Counter((num // 100, num // 10 % 10, num % 10))
            if all(have[d] >= c for d, c in need.items()):
                count += 1
        return count
