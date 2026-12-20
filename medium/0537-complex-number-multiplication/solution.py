from typing import Tuple


class Solution:
    def complexNumberMultiply(self, num1: str, num2: str) -> str:
        def parse(s: str) -> Tuple[int, int]:
            # "a+bi": the real part ends at the first '+'; b may carry its own '-'.
            real, imag = s[:-1].split("+", 1)
            return int(real), int(imag)

        a, b = parse(num1)
        c, d = parse(num2)
        # (a + bi)(c + di) = (ac - bd) + (ad + bc)i, since i^2 = -1
        return f"{a * c - b * d}+{a * d + b * c}i"
