class Solution:
    def countDistinct(self, n: int) -> int:
        # removing zeros maps 1..n onto exactly the zero-free numbers <= n,
        # so count numbers in [1, n] whose digits are all 1..9
        s = str(n)
        L = len(s)
        pow9 = [1] * (L + 1)
        for i in range(1, L + 1):
            pow9[i] = pow9[i - 1] * 9
        total = sum(pow9[d] for d in range(1, L))  # shorter lengths
        for i, ch in enumerate(s):
            c = int(ch)
            if c == 0:
                return total  # no zero-free number can match this prefix
            total += (c - 1) * pow9[L - 1 - i]
        return total + 1  # n itself is zero-free
