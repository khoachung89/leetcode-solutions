public class Solution
{
    public long PerfectPairs(int[] nums)
    {
        long[] a = nums.Select(x => Math.Abs((long)x)).ToArray();
        Array.Sort(a);
        long count = 0;
        int left = 0;
        for (int right = 0; right < a.Length; right++)
        {
            // the pair (small, big) works exactly when big <= 2 * small
            while (2 * a[left] < a[right]) left++;
            count += right - left;
        }
        return count;
    }
}
