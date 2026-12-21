public class Solution
{
    public int MinOperations(int[] nums, int k)
    {
        var above = new HashSet<int>();
        foreach (int x in nums)
        {
            if (x < k) return -1;
            if (x > k) above.Add(x);
        }
        return above.Count;
    }
}
