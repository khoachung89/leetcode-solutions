public class Solution
{
    public bool IsPalindrome(int x)
    {
        // Negatives, and numbers ending in 0 (other than 0 itself), cannot be palindromes.
        if (x < 0 || (x % 10 == 0 && x != 0)) return false;
        int reversedHalf = 0;
        while (x > reversedHalf) // stop once we have reversed half of the digits
        {
            reversedHalf = reversedHalf * 10 + x % 10;
            x /= 10;
        }
        // Even digit count: halves are equal. Odd: drop the middle digit from reversedHalf.
        return x == reversedHalf || x == reversedHalf / 10;
    }
}
