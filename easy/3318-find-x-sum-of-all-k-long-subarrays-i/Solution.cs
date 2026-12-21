public class Solution
{
    public int[] FindXSum(int[] nums, int k, int x)
    {
        var res = new int[nums.Length - k + 1];
        for (int start = 0; start + k <= nums.Length; start++)
        {
            var freq = new Dictionary<int, int>();
            for (int i = start; i < start + k; i++)
                freq[nums[i]] = freq.GetValueOrDefault(nums[i]) + 1;
            // Most frequent first; on a tie the larger value wins.
            res[start] = freq.OrderByDescending(p => p.Value).ThenByDescending(p => p.Key)
                .Take(x).Sum(p => p.Key * p.Value);
        }
        return res;
    }
}
