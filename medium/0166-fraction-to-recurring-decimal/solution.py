class Solution:
    def fractionToDecimal(self, numerator: int, denominator: int) -> str:
        if numerator == 0:
            return "0"
        out = []
        if (numerator < 0) != (denominator < 0):
            out.append("-")
        n, d = abs(numerator), abs(denominator)
        out.append(str(n // d))
        r = n % d
        if r == 0:
            return "".join(out)
        out.append(".")
        seen = {}  # remainder -> index in out of the digit it produces
        while r != 0:
            if r in seen:
                out.insert(seen[r], "(")
                out.append(")")
                break
            seen[r] = len(out)
            r *= 10
            out.append(str(r // d))
            r %= d
        return "".join(out)
