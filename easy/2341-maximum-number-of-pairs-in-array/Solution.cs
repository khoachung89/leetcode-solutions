public class Solution
{
    public int[] NumberOfPairs(int[] nums)
    {
        var count = new Dictionary<int, int>();
        foreach (int x in nums) count[x] = count.GetValueOrDefault(x) + 1;
        int pairs = 0;
        foreach (int c in count.Values) pairs += c / 2;
        return new[] { pairs, nums.Length - 2 * pairs };
    }
}
