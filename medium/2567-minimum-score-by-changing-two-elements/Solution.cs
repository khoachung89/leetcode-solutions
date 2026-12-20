public class Solution
{
    public int MinimizeSum(int[] nums)
    {
        var a = (int[])nums.Clone();
        Array.Sort(a);
        int n = a.Length;
        // Changing two values = dropping two of the extremes (they can copy a kept value).
        // Drop both largest, both smallest, or one of each.
        return Math.Min(a[n - 3] - a[0], Math.Min(a[n - 1] - a[2], a[n - 2] - a[1]));
    }
}
