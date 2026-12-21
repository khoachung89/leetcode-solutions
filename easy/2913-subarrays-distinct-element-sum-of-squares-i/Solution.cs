public class Solution
{
    public int SumCounts(IList<int> nums)
    {
        int n = nums.Count, total = 0;
        for (int i = 0; i < n; i++)
        {
            var seen = new HashSet<int>();
            for (int j = i; j < n; j++)
            {
                seen.Add(nums[j]); // distinct values of nums[i..j]
                total += seen.Count * seen.Count;
            }
        }
        return total;
    }
}
