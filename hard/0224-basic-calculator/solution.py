class Solution:
    def calculate(self, s: str) -> int:
        result = 0  # value of the current parenthesis level so far
        sign = 1  # sign in front of the number being read
        num = 0
        stack = []  # saved (result, sign) of outer levels
        for ch in s:
            if ch.isdigit():
                num = num * 10 + (ord(ch) - ord("0"))
            elif ch in "+-":
                result += sign * num
                num = 0
                sign = 1 if ch == "+" else -1
            elif ch == "(":
                stack.append(result)
                stack.append(sign)
                result, sign = 0, 1
            elif ch == ")":
                result += sign * num
                num = 0
                result *= stack.pop()  # sign in front of the parenthesis
                result += stack.pop()  # outer level's value before it
            # spaces are skipped
        return result + sign * num
