public class Solution
{
    public IList<string> SummaryRanges(int[] nums)
    {
        var result = new List<string>();
        int n = nums.Length;
        int i = 0;
        while (i < n)
        {
            int start = i;
            // Extend the run while the next value is exactly one more.
            // nums[i] < nums[i + 1] <= int.MaxValue, so nums[i] + 1 cannot overflow here.
            while (i + 1 < n && nums[i + 1] == nums[i] + 1) i++;
            result.Add(start == i ? $"{nums[i]}" : $"{nums[start]}->{nums[i]}");
            i++;
        }
        return result;
    }
}
