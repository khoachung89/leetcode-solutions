public class Solution
{
    public int ReductionOperations(int[] nums)
    {
        var a = (int[])nums.Clone();
        Array.Sort(a);
        int ops = 0;
        int level = 0; // number of distinct values below a[i]
        for (int i = 1; i < a.Length; i++)
        {
            if (a[i] != a[i - 1]) level++;
            ops += level; // this element steps down once per smaller distinct value
        }
        return ops;
    }
}
