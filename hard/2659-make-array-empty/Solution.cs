public class Solution
{
    public long CountOperationsToEmptyArray(int[] nums)
    {
        int n = nums.Length;
        var pos = Enumerable.Range(0, n).ToArray();
        Array.Sort(pos, (a, b) => nums[a].CompareTo(nums[b]));
        long ops = n; // every element is removed once
        for (int i = 1; i < n; i++)
        {
            // wrap-around: one full lap over the n - i elements still present
            if (pos[i] < pos[i - 1]) ops += n - i;
        }
        return ops;
    }
}
