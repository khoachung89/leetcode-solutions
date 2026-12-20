public class Solution
{
    public int SumFourDivisors(int[] nums)
    {
        int total = 0;
        foreach (int n in nums)
        {
            int count = 0, s = 0;
            for (int d = 1; d * d <= n; d++)
            {
                if (n % d != 0) continue;
                int other = n / d;
                if (other == d) { count += 1; s += d; }
                else { count += 2; s += d + other; }
                if (count > 4) break; // too many divisors already
            }
            if (count == 4) total += s;
        }
        return total;
    }
}
