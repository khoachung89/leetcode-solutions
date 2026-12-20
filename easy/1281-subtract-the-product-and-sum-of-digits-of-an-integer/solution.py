class Solution:
    def subtractProductAndSum(self, n: int) -> int:
        product, total = 1, 0
        while n > 0:
            n, digit = divmod(n, 10)  # peel off the last digit
            product *= digit
            total += digit
        return product - total
