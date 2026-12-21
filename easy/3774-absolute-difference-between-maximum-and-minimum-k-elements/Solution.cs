public class Solution
{
    public int AbsDifference(int[] nums, int k)
    {
        var a = (int[])nums.Clone();
        Array.Sort(a);
        int small = 0, large = 0;
        for (int i = 0; i < k; i++)
        {
            small += a[i];
            large += a[a.Length - 1 - i];
        }
        return Math.Abs(large - small);
    }
}
