from typing import List


class Solution:
    def findEvenNumbers(self, digits: List[int]) -> List[int]:
        have = [0] * 10
        for d in digits:
            have[d] += 1
        result = []
        # Try every candidate instead of every arrangement of the digits.
        for num in range(100, 1000, 2):
            need = [0] * 10
            for d in (num // 100, num // 10 % 10, num % 10):
                need[d] += 1
            if all(need[d] <= have[d] for d in range(10)):
                result.append(num)
        return result
