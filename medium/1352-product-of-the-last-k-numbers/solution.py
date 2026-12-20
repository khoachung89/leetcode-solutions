class ProductOfNumbers:
    def __init__(self):
        # prefix[i] = product of the last i numbers added since the most recent zero
        # (as running prefix products); prefix[0] = 1 is a sentinel.
        self.prefix = [1]

    def add(self, num: int) -> None:
        if num == 0:
            self.prefix = [1]  # nothing before a zero can be used without hitting it
        else:
            self.prefix.append(self.prefix[-1] * num)

    def getProduct(self, k: int) -> int:
        # Fewer than k numbers since the last zero: the window contains that zero.
        if k >= len(self.prefix):
            return 0
        return self.prefix[-1] // self.prefix[-1 - k]
