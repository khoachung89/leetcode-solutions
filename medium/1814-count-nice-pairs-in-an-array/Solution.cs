public class Solution
{
    private static long Rev(long x)
    {
        long r = 0;
        while (x > 0)
        {
            r = r * 10 + x % 10;
            x /= 10;
        }
        return r;
    }

    public int CountNicePairs(int[] nums)
    {
        const long Mod = 1_000_000_007;
        var seen = new Dictionary<long, long>(); // x - rev(x) -> how many so far
        long ans = 0;
        foreach (int x in nums)
        {
            long key = x - Rev(x);
            seen.TryGetValue(key, out long c);
            ans = (ans + c) % Mod;
            seen[key] = c + 1;
        }
        return (int)ans;
    }
}
