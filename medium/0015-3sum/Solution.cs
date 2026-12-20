public class Solution
{
    public IList<IList<int>> ThreeSum(int[] nums)
    {
        Array.Sort(nums);
        int n = nums.Length;
        var result = new List<IList<int>>();
        for (int i = 0; i < n - 2; i++)
        {
            if (nums[i] > 0) break; // smallest value is positive: no more zero sums
            if (i > 0 && nums[i] == nums[i - 1]) continue; // same anchor as before
            int lo = i + 1, hi = n - 1;
            while (lo < hi)
            {
                int total = nums[i] + nums[lo] + nums[hi];
                if (total < 0) lo++;
                else if (total > 0) hi--;
                else
                {
                    result.Add(new List<int> { nums[i], nums[lo], nums[hi] });
                    lo++;
                    hi--;
                    while (lo < hi && nums[lo] == nums[lo - 1]) lo++; // skip duplicate middle values
                }
            }
        }
        return result;
    }
}
