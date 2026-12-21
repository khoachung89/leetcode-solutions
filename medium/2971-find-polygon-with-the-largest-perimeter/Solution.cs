public class Solution
{
    public long LargestPerimeter(int[] nums)
    {
        var a = (int[])nums.Clone();
        Array.Sort(a);
        long best = -1;
        long prefix = 0; // sum of all values before index i
        for (int i = 0; i < a.Length; i++)
        {
            // a[i] is the longest side; all smaller sides together must beat it
            if (i >= 2 && prefix > a[i]) best = prefix + a[i];
            prefix += a[i];
        }
        return best;
    }
}
