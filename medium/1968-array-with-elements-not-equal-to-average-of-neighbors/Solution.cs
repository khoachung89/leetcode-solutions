public class Solution
{
    public int[] RearrangeArray(int[] nums)
    {
        var a = (int[])nums.Clone();
        Array.Sort(a);
        // swap the pairs (1, 2), (3, 4), ...: the result zigzags low, high, low, high, ...
        for (int i = 1; i + 1 < a.Length; i += 2)
        {
            (a[i], a[i + 1]) = (a[i + 1], a[i]);
        }
        return a;
    }
}
