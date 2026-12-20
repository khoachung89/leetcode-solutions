public class Solution
{
    public void WiggleSort(int[] nums)
    {
        var s = (int[])nums.Clone();
        Array.Sort(s);
        int n = nums.Length, half = (n + 1) / 2;
        // Small half goes to even slots, large half to odd slots, both reversed
        // so that equal middle values end up as far apart as possible.
        int k = half - 1;
        for (int i = 0; i < n; i += 2) nums[i] = s[k--];
        k = n - 1;
        for (int i = 1; i < n; i += 2) nums[i] = s[k--];
    }
}
