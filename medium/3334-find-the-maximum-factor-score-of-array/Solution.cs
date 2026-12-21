public class Solution
{
    private static long Gcd(long a, long b)
    {
        while (b != 0) (a, b) = (b, a % b);
        return a;
    }

    private static long Lcm(long a, long b) => a / Gcd(a, b) * b;

    public long MaxScore(int[] nums)
    {
        int n = nums.Length;
        // Prefix and suffix gcd / lcm let us drop any one element in O(1).
        var pg = new long[n + 1];
        var pl = new long[n + 1];
        var sg = new long[n + 1];
        var sl = new long[n + 1];
        pl[0] = 1;
        sl[n] = 1;
        for (int i = 0; i < n; i++)
        {
            pg[i + 1] = Gcd(pg[i], nums[i]);
            pl[i + 1] = Lcm(pl[i], nums[i]);
        }
        for (int i = n - 1; i >= 0; i--)
        {
            sg[i] = Gcd(sg[i + 1], nums[i]);
            sl[i] = Lcm(sl[i + 1], nums[i]);
        }
        long best = pg[n] * pl[n]; // remove nothing
        for (int i = 0; i < n; i++)
        {
            // Remove nums[i]; an empty array has gcd 0, so score 0.
            best = Math.Max(best, Gcd(pg[i], sg[i + 1]) * Lcm(pl[i], sl[i + 1]));
        }
        return best;
    }
}
