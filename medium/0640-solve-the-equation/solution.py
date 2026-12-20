from typing import Tuple


class Solution:
    def solveEquation(self, equation: str) -> str:
        def parse(side: str) -> Tuple[int, int]:
            # Returns (coefficient of x, constant) of a side like "-2x+3-x".
            coef = const = 0
            i, n = 0, len(side)
            while i < n:
                sign = 1
                if side[i] in "+-":
                    sign = -1 if side[i] == "-" else 1
                    i += 1
                j = i
                while j < n and side[j].isdigit():
                    j += 1
                digits = side[i:j]
                if j < n and side[j] == "x":
                    coef += sign * (int(digits) if digits else 1)  # "x" alone means 1x
                    j += 1
                else:
                    const += sign * int(digits)
                i = j
            return coef, const

        left, right = equation.split("=")
        a1, b1 = parse(left)
        a2, b2 = parse(right)
        a, b = a1 - a2, b2 - b1  # a * x = b
        if a == 0:
            return "Infinite solutions" if b == 0 else "No solution"
        return f"x={b // a}"
