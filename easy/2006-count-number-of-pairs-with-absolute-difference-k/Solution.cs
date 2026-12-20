public class Solution
{
    public int CountKDifference(int[] nums, int k)
    {
        var count = new Dictionary<int, int>(); // value -> occurrences seen so far
        int pairs = 0;
        foreach (int x in nums)
        {
            count.TryGetValue(x - k, out int below);
            count.TryGetValue(x + k, out int above);
            pairs += below + above;
            count.TryGetValue(x, out int c);
            count[x] = c + 1;
        }
        return pairs;
    }
}
