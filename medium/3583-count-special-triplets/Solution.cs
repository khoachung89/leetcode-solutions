public class Solution
{
    public int SpecialTriplets(int[] nums)
    {
        const long Mod = 1_000_000_007;
        var right = new Dictionary<int, long>();
        var left = new Dictionary<int, long>();
        foreach (int x in nums) right[x] = right.GetValueOrDefault(x) + 1;
        long ans = 0;
        foreach (int x in nums)
        {
            right[x]--; // x is now the middle element
            ans = (ans + left.GetValueOrDefault(2 * x) * right.GetValueOrDefault(2 * x)) % Mod;
            left[x] = left.GetValueOrDefault(x) + 1;
        }
        return (int)ans;
    }
}
