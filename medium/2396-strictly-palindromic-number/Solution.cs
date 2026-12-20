public class Solution
{
    public bool IsStrictlyPalindromic(int n)
    {
        // For n >= 4, n written in base n - 2 is "12" (n = 1 * (n - 2) + 2),
        // which is never a palindrome, so no valid n is strictly palindromic.
        return false;
    }
}
