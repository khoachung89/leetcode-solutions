public class Solution
{
    public int[] ResultsArray(int[] nums, int k)
    {
        // run = length of the run of +1 steps that ends at index i
        int n = nums.Length;
        var res = new int[n - k + 1];
        int run = 0;
        for (int i = 0; i < n; i++)
        {
            run = i > 0 && (long)nums[i] == (long)nums[i - 1] + 1 ? run + 1 : 1;
            if (i >= k - 1) res[i - k + 1] = run >= k ? nums[i] : -1;
        }
        return res;
    }
}
