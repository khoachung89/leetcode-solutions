public class Solution
{
    public long CountBadPairs(int[] nums)
    {
        // j - i == nums[j] - nums[i]  <=>  nums[i] - i == nums[j] - j
        var seen = new Dictionary<int, int>();
        long bad = 0; // up to ~5e9, needs 64 bits
        for (int j = 0; j < nums.Length; j++)
        {
            int key = nums[j] - j;
            int good = seen.GetValueOrDefault(key); // earlier indices that pair well with j
            bad += j - good;
            seen[key] = good + 1;
        }
        return bad;
    }
}
