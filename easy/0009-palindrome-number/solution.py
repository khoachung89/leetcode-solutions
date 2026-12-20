class Solution:
    def isPalindrome(self, x: int) -> bool:
        # Negatives, and numbers ending in 0 (other than 0 itself), cannot be palindromes.
        if x < 0 or (x % 10 == 0 and x != 0):
            return False
        reversed_half = 0
        while x > reversed_half:  # stop once we have reversed half of the digits
            reversed_half = reversed_half * 10 + x % 10
            x //= 10
        # Even digit count: halves are equal. Odd: drop the middle digit from reversed_half.
        return x == reversed_half or x == reversed_half // 10
