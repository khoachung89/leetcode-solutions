class Solution:
    def concatHex36(self, n: int) -> str:
        digits = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"

        def to_base(x: int, b: int) -> str:
            if x == 0:
                return "0"
            out = []
            while x > 0:
                out.append(digits[x % b])
                x //= b
            return "".join(reversed(out))

        return to_base(n * n, 16) + to_base(n * n * n, 36)
