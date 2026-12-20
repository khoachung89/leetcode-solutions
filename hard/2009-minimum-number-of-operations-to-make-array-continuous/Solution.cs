public class Solution
{
    public int MinOperations(int[] nums)
    {
        int n = nums.Length;
        var vals = nums.Distinct().OrderBy(v => v).ToArray(); // values we could keep
        int keep = 0, right = 0;
        for (int left = 0; left < vals.Length; left++)
        {
            // the final range is [vals[left], vals[left] + n - 1]; use long to avoid overflow
            while (right < vals.Length && vals[right] <= (long)vals[left] + n - 1) right++;
            keep = Math.Max(keep, right - left);
        }
        return n - keep;
    }
}
