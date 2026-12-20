class Solution:
    def findNthDigit(self, n: int) -> int:
        length, count, start = 1, 9, 1
        # Skip whole blocks of numbers with the same digit count.
        while n > length * count:
            n -= length * count
            length += 1
            count *= 10
            start *= 10
        number = start + (n - 1) // length
        return int(str(number)[(n - 1) % length])
