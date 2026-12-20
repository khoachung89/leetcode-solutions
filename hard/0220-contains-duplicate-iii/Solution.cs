public class Solution
{
    public bool ContainsNearbyAlmostDuplicate(int[] nums, int indexDiff, int valueDiff)
    {
        long width = (long)valueDiff + 1; // two values in the same bucket differ by at most valueDiff
        var buckets = new Dictionary<long, long>(); // bucket id -> the one value of the window that falls in it
        for (int i = 0; i < nums.Length; i++)
        {
            long x = nums[i];
            long b = Bucket(x, width);
            if (buckets.ContainsKey(b)) return true;
            if (buckets.TryGetValue(b - 1, out long left) && x - left <= valueDiff) return true;
            if (buckets.TryGetValue(b + 1, out long right) && right - x <= valueDiff) return true;
            buckets[b] = x;
            if (i >= indexDiff) buckets.Remove(Bucket(nums[i - indexDiff], width)); // keep the last indexDiff values
        }
        return false;
    }

    // Floor division: C#'s / rounds toward zero, which would put -1 and 1 in the same bucket.
    private static long Bucket(long x, long width) => x >= 0 ? x / width : (x + 1) / width - 1;
}
