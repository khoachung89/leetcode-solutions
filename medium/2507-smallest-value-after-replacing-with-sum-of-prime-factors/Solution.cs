public class Solution
{
    public int SmallestValue(int n)
    {
        while (true)
        {
            int total = 0, x = n;
            for (int p = 2; p * p <= x; p++)
            {
                while (x % p == 0)
                {
                    total += p;
                    x /= p;
                }
            }
            if (x > 1) total += x;
            if (total == n) return n; // n is prime, or n == 4
            n = total;
        }
    }
}
