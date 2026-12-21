public class Solution
{
    public int MaxEqualAdjacentPairs(int[] nums)
    {
        int baseCount = 0, most = 0;
        var pairs = new Dictionary<long, int>();
        for (int i = 0; i + 1 < nums.Length; i++)
        {
            int a = nums[i], b = nums[i + 1];
            if (a == b) { baseCount++; continue; }
            long key = (long)Math.Min(a, b) * 1_000_000_007L + Math.Max(a, b);
            int c = pairs.GetValueOrDefault(key) + 1;
            pairs[key] = c;
            most = Math.Max(most, c);
        }
        return baseCount + most;
    }
}
