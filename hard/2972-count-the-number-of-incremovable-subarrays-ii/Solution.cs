public class Solution
{
    public long IncremovableSubarrayCount(int[] nums)
    {
        int n = nums.Length;
        // i = last index of the longest strictly increasing prefix
        int i = 0;
        while (i + 1 < n && nums[i] < nums[i + 1]) i++;
        if (i == n - 1) return (long)n * (n + 1) / 2; // already increasing
        // removals that reach the end: the kept prefix is nums[0..l-1], l in 0..i+1
        long total = i + 2;
        // j = first kept index of a non-empty increasing suffix
        for (int j = n - 1; ; j--)
        {
            // the prefix may only keep values smaller than nums[j]
            while (i >= 0 && nums[i] >= nums[j]) i--;
            total += i + 2; // l in 0..i+1, removal is nums[l..j-1]
            if (nums[j - 1] >= nums[j]) break; // suffix cannot grow further left
        }
        return total;
    }
}
