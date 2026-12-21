public class Solution
{
    public int MinRemoval(int[] nums, int k)
    {
        var a = (int[])nums.Clone();
        Array.Sort(a);
        int n = a.Length, best = 0;
        // sliding window: for each smallest kept value, extend r as far as allowed
        for (int l = 0, r = 0; l < n; l++)
        {
            if (r < l) r = l;
            while (r < n && a[r] <= (long)a[l] * k) r++;
            best = Math.Max(best, r - l);
        }
        return n - best;
    }
}
