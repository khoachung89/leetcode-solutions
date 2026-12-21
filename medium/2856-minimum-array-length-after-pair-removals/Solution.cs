public class Solution
{
    public int MinLengthAfterRemovals(IList<int> nums)
    {
        int n = nums.Count;
        var freq = new Dictionary<int, int>();
        int m = 0; // size of the most frequent value
        foreach (int x in nums)
        {
            freq.TryGetValue(x, out int c);
            c++;
            freq[x] = c;
            if (c > m) m = c;
        }
        // Every other element pairs off with the majority value; the rest stays.
        if (2 * m > n) return 2 * m - n;
        return n % 2;
    }
}
