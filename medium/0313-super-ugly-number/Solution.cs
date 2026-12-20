public class Solution
{
    public int NthSuperUglyNumber(int n, int[] primes)
    {
        var ugly = new long[n];
        ugly[0] = 1;
        var idx = new int[primes.Length]; // idx[j]: next ugly number to multiply by primes[j]
        var next = new long[primes.Length]; // next[j] = ugly[idx[j]] * primes[j]; long, as it may pass int range
        for (int j = 0; j < primes.Length; j++) next[j] = primes[j];
        for (int i = 1; i < n; i++)
        {
            long smallest = long.MaxValue;
            foreach (long v in next) if (v < smallest) smallest = v;
            ugly[i] = smallest;
            for (int j = 0; j < primes.Length; j++)
            {
                if (next[j] == smallest) // advance every prime that produced it (no duplicates)
                {
                    idx[j]++;
                    next[j] = ugly[idx[j]] * primes[j];
                }
            }
        }
        return (int)ugly[n - 1];
    }
}
