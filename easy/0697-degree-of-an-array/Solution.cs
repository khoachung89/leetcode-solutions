public class Solution
{
    public int FindShortestSubArray(int[] nums)
    {
        var first = new Dictionary<int, int>(); // value -> first index
        var count = new Dictionary<int, int>(); // value -> occurrences so far
        int degree = 0, best = 0;
        for (int i = 0; i < nums.Length; i++)
        {
            int x = nums[i];
            first.TryAdd(x, i);
            int c = count.GetValueOrDefault(x) + 1;
            count[x] = c;
            int span = i - first[x] + 1; // shortest subarray holding every copy of x seen so far
            if (c > degree || (c == degree && span < best))
            {
                degree = c;
                best = span;
            }
        }
        return best;
    }
}
