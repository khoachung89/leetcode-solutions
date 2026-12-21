public class Solution
{
    public long SumOfLargestPrimes(string s)
    {
        static bool IsPrime(long x)
        {
            if (x < 2) return false;
            if (x % 2 == 0) return x == 2;
            for (long i = 3; i * i <= x; i += 2)
                if (x % i == 0) return false;
            return true;
        }
        var primes = new HashSet<long>();
        for (int i = 0; i < s.Length; i++)
        {
            long value = 0; // up to 10 digits, needs 64 bits
            for (int j = i; j < s.Length; j++)
            {
                value = value * 10 + (s[j] - '0'); // leading zeros vanish on their own
                if (!primes.Contains(value) && IsPrime(value)) primes.Add(value);
            }
        }
        return primes.OrderByDescending(p => p).Take(3).Sum();
    }
}
