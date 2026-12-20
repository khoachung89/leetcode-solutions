public class Solution
{
    public IList<int> FindDuplicates(int[] nums)
    {
        var result = new List<int>();
        foreach (int x in nums)
        {
            int v = Math.Abs(x); // the value; its sign may have been flipped by an earlier mark
            if (nums[v - 1] < 0) result.Add(v); // slot v - 1 already marked: v seen before
            else nums[v - 1] = -nums[v - 1];
        }
        return result;
    }
}
