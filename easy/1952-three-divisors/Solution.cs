public class Solution
{
    public bool IsThree(int n)
    {
        // exactly three divisors <=> n = p * p with p prime
        int r = (int)Math.Round(Math.Sqrt(n));
        if (r * r != n || r < 2) return false;
        for (int d = 2; d * d <= r; d++)
        {
            if (r % d == 0) return false;
        }
        return true;
    }
}
