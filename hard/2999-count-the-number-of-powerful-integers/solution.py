class Solution:
    def numberOfPowerfulInt(self, start: int, finish: int, limit: int, s: str) -> int:
        def count(x: int) -> int:
            """How many integers in [0, x] end with s and use only digits <= limit."""
            t = str(x)
            p = len(t) - len(s)  # digits of the free prefix
            if p < 0:
                return 0
            res = 0
            for i in range(p):
                d = int(t[i])
                if d > limit:
                    # any allowed digit here keeps us below x; the rest is free
                    return res + (limit + 1) ** (p - i)
                res += d * (limit + 1) ** (p - 1 - i)
            # prefix equal to x's own prefix: the suffix must not exceed x's tail
            if t[p:] >= s:
                res += 1
            return res

        return count(finish) - count(start - 1)
