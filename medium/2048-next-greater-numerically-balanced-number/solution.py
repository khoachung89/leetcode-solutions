class Solution:
    def nextBeautifulNumber(self, n: int) -> int:
        def balanced(x: int) -> bool:
            count = [0] * 10
            while x:
                count[x % 10] += 1
                x //= 10
            # every digit that appears must appear exactly as many times as its value
            return all(c == 0 or c == d for d, c in enumerate(count))

        # The answer is at most 1224444 (the smallest balanced 7-digit number),
        # so trying candidates one by one stays fast for n <= 10^6.
        x = n + 1
        while not balanced(x):
            x += 1
        return x
