MOD = 10**9 + 7
# modular inverses of every possible multiplier (1..100)
_INV = [0] + [pow(m, MOD - 2, MOD) for m in range(1, 101)]


class Fancy:
    """Every real value is a * stored + b (mod MOD) for one global pair (a, b)."""

    def __init__(self):
        self.stored = []
        self.a, self.b = 1, 0
        self.inv_a = 1  # inverse of a, kept up to date so append stays O(1)

    def append(self, val: int) -> None:
        # store x with a * x + b == val, i.e. x = (val - b) / a
        self.stored.append((val - self.b) * self.inv_a % MOD)

    def addAll(self, inc: int) -> None:
        self.b = (self.b + inc) % MOD

    def multAll(self, m: int) -> None:
        self.a = self.a * m % MOD
        self.b = self.b * m % MOD
        self.inv_a = self.inv_a * _INV[m] % MOD

    def getIndex(self, idx: int) -> int:
        if idx >= len(self.stored):
            return -1
        return (self.a * self.stored[idx] + self.b) % MOD
