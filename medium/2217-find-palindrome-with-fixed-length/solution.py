from typing import List


class Solution:
    def kthPalindrome(self, queries: List[int], intLength: int) -> List[int]:
        half = (intLength + 1) // 2           # digits that determine the palindrome
        start = 10 ** (half - 1)              # smallest half without a leading zero
        count = 9 * start                     # how many halves exist
        result = []
        for q in queries:
            if q > count:
                result.append(-1)
                continue
            left = start + q - 1
            value = left
            mirror = left // 10 if intLength % 2 else left  # skip the middle digit when odd
            while mirror > 0:
                value = value * 10 + mirror % 10
                mirror //= 10
            result.append(value)
        return result
