class Solution:
    def countLargestGroup(self, n: int) -> int:
        # Digit sums of 1..10^4 are at most 36.
        size = [0] * 37
        for x in range(1, n + 1):
            s = 0
            while x:
                s += x % 10
                x //= 10
            size[s] += 1
        largest = max(size)
        return size.count(largest)
