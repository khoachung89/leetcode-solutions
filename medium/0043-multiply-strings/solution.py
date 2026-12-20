class Solution:
    def multiply(self, num1: str, num2: str) -> str:
        if num1 == "0" or num2 == "0":
            return "0"
        m, n = len(num1), len(num2)
        digits = [0] * (m + n)  # the product has at most m + n digits
        for i in range(m - 1, -1, -1):
            a = ord(num1[i]) - 48
            for j in range(n - 1, -1, -1):
                # num1[i] * num2[j] lands on positions i + j (carry) and i + j + 1 (ones).
                total = a * (ord(num2[j]) - 48) + digits[i + j + 1]
                digits[i + j + 1] = total % 10
                digits[i + j] += total // 10
        start = 1 if digits[0] == 0 else 0  # at most one leading zero
        return "".join(map(str, digits[start:]))
