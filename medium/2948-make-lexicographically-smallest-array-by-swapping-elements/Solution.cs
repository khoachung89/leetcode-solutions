public class Solution
{
    public int[] LexicographicallySmallestArray(int[] nums, int limit)
    {
        int n = nums.Length;
        var order = Enumerable.Range(0, n).ToArray();
        Array.Sort(order, (a, b) => nums[a].CompareTo(nums[b]));
        var res = new int[n];
        int start = 0;
        while (start < n)
        {
            int end = start + 1;
            while (end < n && (long)nums[order[end]] - nums[order[end - 1]] <= limit) end++;
            var positions = new int[end - start];
            Array.Copy(order, start, positions, 0, end - start);
            Array.Sort(positions);
            for (int t = 0; t < positions.Length; t++) res[positions[t]] = nums[order[start + t]];
            start = end;
        }
        return res;
    }
}
