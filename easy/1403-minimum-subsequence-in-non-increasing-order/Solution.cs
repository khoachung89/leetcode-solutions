public class Solution
{
    public IList<int> MinSubsequence(int[] nums)
    {
        var sorted = nums.OrderByDescending(x => x).ToArray();
        int total = nums.Sum();
        int taken = 0;
        var result = new List<int>();
        foreach (int x in sorted)
        {
            result.Add(x);
            taken += x;
            if (taken > total - taken) break;
        }
        return result;
    }
}
