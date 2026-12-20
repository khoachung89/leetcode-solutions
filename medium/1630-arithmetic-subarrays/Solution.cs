public class Solution
{
    public IList<bool> CheckArithmeticSubarrays(int[] nums, int[] l, int[] r)
    {
        var result = new List<bool>(l.Length);
        for (int q = 0; q < l.Length; q++) result.Add(IsArithmetic(nums, l[q], r[q]));
        return result;
    }

    private static bool IsArithmetic(int[] nums, int lo, int hi)
    {
        int k = hi - lo + 1;
        int mn = int.MaxValue, mx = int.MinValue;
        for (int i = lo; i <= hi; i++)
        {
            mn = Math.Min(mn, nums[i]);
            mx = Math.Max(mx, nums[i]);
        }
        if (mn == mx) return true;
        if ((mx - mn) % (k - 1) != 0) return false;
        int d = (mx - mn) / (k - 1);
        var seen = new HashSet<int>();
        for (int i = lo; i <= hi; i++)
        {
            int v = nums[i];
            // each value must sit exactly on a step of the progression, once
            if ((v - mn) % d != 0 || !seen.Add(v)) return false;
        }
        return true;
    }
}
