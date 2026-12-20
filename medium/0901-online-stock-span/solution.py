class StockSpanner:
    def __init__(self):
        self.stack = []  # (price, span), prices strictly decreasing from bottom to top

    def next(self, price: int) -> int:
        span = 1
        while self.stack and self.stack[-1][0] <= price:
            span += self.stack.pop()[1]  # absorb the days that price covered
        self.stack.append((price, span))
        return span
