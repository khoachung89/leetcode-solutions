public class Solution
{
    public int MaximumElementAfterDecrementingAndRearranging(int[] arr)
    {
        var sorted = (int[])arr.Clone();
        Array.Sort(sorted);
        int cur = 0;
        foreach (int x in sorted) cur = Math.Min(x, cur + 1); // climb by one if this value allows it
        return cur;
    }
}
