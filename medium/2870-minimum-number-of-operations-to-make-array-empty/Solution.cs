public class Solution
{
    public int MinOperations(int[] nums)
    {
        var count = new Dictionary<int, int>();
        foreach (int x in nums) count[x] = count.GetValueOrDefault(x) + 1;
        int ops = 0;
        foreach (int c in count.Values)
        {
            if (c == 1) return -1;
            ops += (c + 2) / 3; // ceil(c / 3)
        }
        return ops;
    }
}
