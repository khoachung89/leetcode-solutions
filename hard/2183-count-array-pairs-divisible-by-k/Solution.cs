public class Solution
{
    public long CountPairs(int[] nums, int k)
    {
        var freq = new Dictionary<int, long>();
        foreach (int x in nums)
        {
            int g = Gcd(x, k);
            freq[g] = freq.GetValueOrDefault(g) + 1;
        }
        var keys = freq.Keys.ToArray();
        long total = 0;
        for (int a = 0; a < keys.Length; a++)
        {
            long ga = keys[a];
            for (int b = a; b < keys.Length; b++)
            {
                long gb = keys[b];
                if (ga * gb % k == 0)
                {
                    long ca = freq[keys[a]];
                    total += a == b ? ca * (ca - 1) / 2 : ca * freq[keys[b]];
                }
            }
        }
        return total;
    }

    private static int Gcd(int a, int b)
    {
        while (b != 0) (a, b) = (b, a % b);
        return a;
    }
}
