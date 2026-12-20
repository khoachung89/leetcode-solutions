public class Solution
{
    public int[] DistinctDifferenceArray(int[] nums)
    {
        int n = nums.Length;
        var suffix = new int[n + 1]; // suffix[i] = distinct values in nums[i..]
        var seen = new HashSet<int>();
        for (int i = n - 1; i >= 0; i--)
        {
            seen.Add(nums[i]);
            suffix[i] = seen.Count;
        }
        seen.Clear();
        var ans = new int[n];
        for (int i = 0; i < n; i++)
        {
            seen.Add(nums[i]);
            ans[i] = seen.Count - suffix[i + 1];
        }
        return ans;
    }
}
