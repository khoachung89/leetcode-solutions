public class Solution
{
    public int CountPrimes(int n)
    {
        if (n < 3) return 0;
        var composite = new bool[n]; // composite[i] = true once i is crossed out
        int count = 0;
        for (int i = 2; i < n; i++)
        {
            if (composite[i]) continue;
            count++;
            // Smaller multiples of i were already crossed out by smaller primes.
            for (long j = (long)i * i; j < n; j += i) composite[j] = true;
        }
        return count;
    }
}
