class Solution:
    def calculate(self, s: str) -> int:
        total = 0  # sum of finished terms
        last = 0  # current term (a product/quotient chain), not yet added
        num = 0
        op = "+"  # operator in front of num
        for i, ch in enumerate(s):
            if ch.isdigit():
                num = num * 10 + (ord(ch) - ord("0"))
            if (not ch.isdigit() and ch != " ") or i == len(s) - 1:
                if op == "+":
                    total += last
                    last = num
                elif op == "-":
                    total += last
                    last = -num
                elif op == "*":
                    last *= num
                else:
                    # Integer division truncating toward zero.
                    q = abs(last) // num
                    last = q if last >= 0 else -q
                op = ch
                num = 0
        return total + last
