from typing import List


class Solution:
    def calculateTax(self, brackets: List[List[int]], income: int) -> float:
        tax = 0  # in units of 1/100 dollar times percent, kept integral until the end
        prev = 0
        for upper, percent in brackets:
            if income <= prev:
                break
            taxed = min(income, upper) - prev
            tax += taxed * percent
            prev = upper
        return tax / 100
