public class Solution
{
    public int CountQuadruplets(int[] nums)
    {
        // rewrite a + b + c == d as a + b == d - c and fix the split point b
        int n = nums.Length;
        var diff = new Dictionary<int, int>(); // counts of nums[d] - nums[c] for b < c < d
        int total = 0;
        for (int b = n - 3; b >= 1; b--)
        {
            int c = b + 1;
            for (int d = c + 1; d < n; d++)
            {
                int key = nums[d] - nums[c];
                diff[key] = diff.GetValueOrDefault(key) + 1;
            }
            for (int a = 0; a < b; a++) total += diff.GetValueOrDefault(nums[a] + nums[b]);
        }
        return total;
    }
}
