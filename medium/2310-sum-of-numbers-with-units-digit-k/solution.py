class Solution:
    def minimumNumbers(self, num: int, k: int) -> int:
        if num == 0:
            return 0  # the empty set sums to 0
        # with i numbers, their units digits add to i*k; the rest is free multiples of 10
        for i in range(1, 11):
            if i * k > num:
                break
            if (num - i * k) % 10 == 0:
                return i
        return -1
