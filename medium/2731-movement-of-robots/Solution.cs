public class Solution
{
    public int SumDistance(int[] nums, string s, int d)
    {
        const long MOD = 1_000_000_007L;
        int n = nums.Length;
        // Collisions only swap labels, so each robot can be treated as passing through the others.
        var pos = new long[n];
        for (int i = 0; i < n; i++) pos[i] = s[i] == 'R' ? (long)nums[i] + d : (long)nums[i] - d;
        Array.Sort(pos);
        long total = 0, prefix = 0; // prefix stays below 1e5 * 3e9, fits in long
        for (int i = 0; i < n; i++)
        {
            total = (total + ((i * pos[i] - prefix) % MOD)) % MOD;
            prefix += pos[i];
        }
        return (int)total;
    }
}
