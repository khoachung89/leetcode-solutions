from typing import List


class Solution:
    def addNegabinary(self, arr1: List[int], arr2: List[int]) -> List[int]:
        # Column addition from the least significant digit. A column total s
        # (from -1 to 3) is written as bit + (-2) * carry, so the bit is s & 1
        # and the carry into the next column is -(s >> 1).
        i, j = len(arr1) - 1, len(arr2) - 1
        carry = 0
        digits = []  # least significant first
        while i >= 0 or j >= 0 or carry:
            s = carry
            if i >= 0:
                s += arr1[i]
                i -= 1
            if j >= 0:
                s += arr2[j]
                j -= 1
            digits.append(s & 1)
            carry = -(s >> 1)
        while len(digits) > 1 and digits[-1] == 0:
            digits.pop()  # drop leading zeros
        return digits[::-1]
