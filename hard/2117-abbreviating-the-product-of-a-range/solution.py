class Solution:
    def abbreviateProduct(self, left: int, right: int) -> str:
        # 1. Trailing zeros = min(#factors of 2, #factors of 5) in the product.
        twos = fives = 0
        for i in range(left, right + 1):
            x = i
            while x % 2 == 0:
                x //= 2
                twos += 1
            while x % 5 == 0:
                x //= 5
                fives += 1
        zeros = min(twos, fives)

        # 2. Walk the range again, removing `zeros` twos and `zeros` fives.
        #    exact: the reduced product while it stays below 10^10 (so we know if it has <= 10 digits)
        #    suffix: the reduced product mod 10^5 (its last five digits)
        #    lead:   the full product as a float, scaled down to keep its leading digits
        LIMIT = 10**10
        rem2 = rem5 = zeros
        exact, big, suffix, lead = 1, False, 1, 1.0
        for i in range(left, right + 1):
            x = i
            while rem2 and x % 2 == 0:
                x //= 2
                rem2 -= 1
            while rem5 and x % 5 == 0:
                x //= 5
                rem5 -= 1
            suffix = suffix * x % 100000
            if not big:
                exact *= x
                if exact >= LIMIT:
                    big = True
            lead *= i
            while lead >= 1e10:
                lead /= 10

        if not big:
            return f"{exact}e{zeros}"
        while lead >= 1e5:
            lead /= 10
        return f"{int(lead)}...{suffix:05d}e{zeros}"
