public class Solution
{
    public IList<IList<int>> FourSum(int[] nums, int target)
    {
        Array.Sort(nums);
        int n = nums.Length;
        var result = new List<IList<int>>();
        for (int i = 0; i < n - 3; i++)
        {
            if (i > 0 && nums[i] == nums[i - 1]) continue; // same first value as before
            for (int j = i + 1; j < n - 2; j++)
            {
                if (j > i + 1 && nums[j] == nums[j - 1]) continue; // same second value as before
                int lo = j + 1, hi = n - 1;
                while (lo < hi)
                {
                    // long: four values up to 1e9 overflow int
                    long total = (long)nums[i] + nums[j] + nums[lo] + nums[hi];
                    if (total < target) lo++;
                    else if (total > target) hi--;
                    else
                    {
                        result.Add(new List<int> { nums[i], nums[j], nums[lo], nums[hi] });
                        lo++;
                        hi--;
                        while (lo < hi && nums[lo] == nums[lo - 1]) lo++; // skip duplicate third values
                    }
                }
            }
        }
        return result;
    }
}
