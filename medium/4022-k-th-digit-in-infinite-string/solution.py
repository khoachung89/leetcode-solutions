class Solution:
    def kthDigit(self, k: int) -> int:
        # Each block 10b..10b+9 holds numbers of one length, so the d-digit numbers form
        # one stretch; only their order inside each block changes.
        d, count, first = 1, 9, 1
        while k > d * count:
            k -= d * count
            d += 1
            count *= 10
            first *= 10
        pos = k - 1
        num = first + pos // d  # the number at this place if every block ran upwards
        block = num // 10
        if block % 2 == 1:
            num = 10 * block + 9 - num % 10  # odd blocks run downwards
        return int(str(num)[pos % d])
