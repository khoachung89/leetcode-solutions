class Solution:
    def strWithout3a3b(self, a: int, b: int) -> str:
        # Write the letter with more copies left, unless the last two letters already are that
        # letter; then write the other one. Spending the larger pile first keeps both runs short.
        res = []
        while a or b:
            if len(res) >= 2 and res[-1] == res[-2]:
                write_a = res[-1] == "b"
            else:
                write_a = a >= b
            if write_a:
                res.append("a")
                a -= 1
            else:
                res.append("b")
                b -= 1
        return "".join(res)
