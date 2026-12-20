public class Solution
{
    public int[] FindErrorNums(int[] nums)
    {
        int n = nums.Length;
        var count = new int[n + 1]; // count[v] = how many times v appears
        foreach (int v in nums) count[v]++;
        int dup = 0, missing = 0;
        for (int v = 1; v <= n; v++)
        {
            if (count[v] == 2) dup = v;
            else if (count[v] == 0) missing = v;
        }
        return new[] { dup, missing };
    }
}
