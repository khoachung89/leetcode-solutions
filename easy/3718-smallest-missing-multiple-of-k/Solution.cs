public class Solution
{
    public int MissingMultiple(int[] nums, int k)
    {
        var seen = new HashSet<int>(nums);
        int m = k;
        while (seen.Contains(m)) m += k; // at most nums.Length + 1 steps
        return m;
    }
}
