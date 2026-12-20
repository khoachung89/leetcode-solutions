public class Solution
{
    public IList<int> FindDisappearedNumbers(int[] nums)
    {
        // Value v marks slot v - 1 by making it negative; the array itself is the "seen" set.
        foreach (int x in nums)
        {
            int i = Math.Abs(x) - 1;
            if (nums[i] > 0) nums[i] = -nums[i];
        }
        // Slots still positive belong to values that never appeared.
        var result = new List<int>();
        for (int i = 0; i < nums.Length; i++)
            if (nums[i] > 0) result.Add(i + 1);
        return result;
    }
}
