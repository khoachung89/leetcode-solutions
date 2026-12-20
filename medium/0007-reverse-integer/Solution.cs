public class Solution
{
    public int Reverse(int x)
    {
        int result = 0;
        while (x != 0)
        {
            int digit = x % 10; // keeps the sign of x
            x /= 10;
            // Check before appending the digit so we never leave the 32-bit range.
            if (result > int.MaxValue / 10 || (result == int.MaxValue / 10 && digit > 7)) return 0;
            if (result < int.MinValue / 10 || (result == int.MinValue / 10 && digit < -8)) return 0;
            result = result * 10 + digit;
        }
        return result;
    }
}
