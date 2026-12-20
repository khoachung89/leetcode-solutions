public class Solution
{
    public int LongestSubsequence(int[] arr, int difference)
    {
        var bestEnd = new Dictionary<int, int>(); // value -> longest valid subsequence ending with that value
        int best = 0;
        foreach (int x in arr)
        {
            int length = (bestEnd.TryGetValue(x - difference, out int prev) ? prev : 0) + 1;
            bestEnd[x] = length;
            best = Math.Max(best, length);
        }
        return best;
    }
}
