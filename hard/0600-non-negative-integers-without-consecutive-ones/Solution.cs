public class Solution
{
    public int FindIntegers(int n)
    {
        // fib[k] = number of k-bit strings (leading zeros allowed) with no "11".
        var fib = new int[32];
        fib[0] = 1;
        fib[1] = 2;
        for (int k = 2; k < 32; k++) fib[k] = fib[k - 1] + fib[k - 2];
        int count = 0, prev = 0;
        for (int k = 30; k >= 0; k--)
        {
            if (((n >> k) & 1) == 1)
            {
                // Put 0 here instead: the k lower bits are then free (no "11" inside).
                count += fib[k];
                if (prev == 1) return count; // n itself has "11"; every valid number <= n is counted
                prev = 1;
            }
            else
            {
                prev = 0;
            }
        }
        return count + 1; // n itself is valid
    }
}
