public class Solution
{
    public bool PrimeSubOperation(int[] nums)
    {
        int limit = nums.Max() + 1;
        var sieve = new bool[limit + 1];
        for (int i = 2; i <= limit; i++) sieve[i] = true;
        for (int i = 2; i * i <= limit; i++)
        {
            if (!sieve[i]) continue;
            for (int j = i * i; j <= limit; j += i) sieve[j] = false;
        }
        var primes = new List<int>();
        for (int i = 2; i <= limit; i++) if (sieve[i]) primes.Add(i);

        int prev = 0;
        foreach (int value in nums)
        {
            int x = value;
            int idx = LowerBound(primes, x - prev) - 1; // largest prime < x - prev
            if (idx >= 0) x -= primes[idx];
            if (x <= prev) return false;
            prev = x;
        }
        return true;
    }

    private static int LowerBound(List<int> a, int target)
    {
        int lo = 0, hi = a.Count;
        while (lo < hi)
        {
            int mid = (lo + hi) / 2;
            if (a[mid] < target) lo = mid + 1;
            else hi = mid;
        }
        return lo;
    }
}
