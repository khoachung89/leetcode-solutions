class Solution:
    def isNumber(self, s: str) -> bool:
        seen_digit = seen_dot = seen_exp = False
        for i, c in enumerate(s):
            if c.isdigit():
                seen_digit = True
            elif c in "+-":
                # A sign may only open the number or follow the exponent marker.
                if i > 0 and s[i - 1] not in "eE":
                    return False
            elif c in "eE":
                # One exponent, and it needs a mantissa with digits before it.
                if seen_exp or not seen_digit:
                    return False
                seen_exp = True
                seen_digit = False  # the exponent needs digits of its own
            elif c == ".":
                # One dot, and never inside the exponent.
                if seen_dot or seen_exp:
                    return False
                seen_dot = True
            else:
                return False
        return seen_digit
