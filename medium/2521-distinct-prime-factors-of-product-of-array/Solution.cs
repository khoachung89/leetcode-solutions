public class Solution
{
    public int DistinctPrimeFactors(int[] nums)
    {
        var primes = new HashSet<int>();
        foreach (int num in nums)
        {
            int x = num;
            for (int p = 2; p * p <= x; p++)
            {
                if (x % p == 0)
                {
                    primes.Add(p);
                    while (x % p == 0) x /= p;
                }
            }
            if (x > 1) primes.Add(x); // what is left is a prime itself
        }
        return primes.Count;
    }
}
