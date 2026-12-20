public class Solution
{
    public int FindValidSplit(int[] nums)
    {
        int n = nums.Length;
        var factors = new List<int>[n];
        var last = new Dictionary<int, int>(); // prime -> last index whose value it divides
        for (int i = 0; i < n; i++)
        {
            factors[i] = PrimeFactors(nums[i]);
            foreach (int p in factors[i]) last[p] = i;
        }

        int reach = 0; // every prime seen so far stops appearing at or before this index
        for (int i = 0; i < n - 1; i++)
        {
            foreach (int p in factors[i]) reach = Math.Max(reach, last[p]);
            if (reach == i) return i;
        }
        return -1;
    }

    private static List<int> PrimeFactors(int x)
    {
        var ps = new List<int>();
        for (int p = 2; p * p <= x; p++)
        {
            if (x % p != 0) continue;
            ps.Add(p);
            while (x % p == 0) x /= p;
        }
        if (x > 1) ps.Add(x);
        return ps;
    }
}
