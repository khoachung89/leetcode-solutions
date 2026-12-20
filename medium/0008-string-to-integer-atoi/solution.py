class Solution:
    def myAtoi(self, s: str) -> int:
        INT_MAX, INT_MIN = 2**31 - 1, -(2**31)
        i, n = 0, len(s)
        while i < n and s[i] == " ":  # 1. skip leading spaces
            i += 1
        sign = 1
        if i < n and s[i] in "+-":  # 2. optional sign
            sign = -1 if s[i] == "-" else 1
            i += 1
        result = 0
        while i < n and "0" <= s[i] <= "9":  # 3. read digits
            digit = ord(s[i]) - ord("0")
            # 4. clamp as soon as the next digit would overflow
            if result > (INT_MAX - digit) // 10:
                return INT_MAX if sign == 1 else INT_MIN
            result = result * 10 + digit
            i += 1
        return sign * result
