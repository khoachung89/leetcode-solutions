public class Solution
{
    public int UnequalTriplets(int[] nums)
    {
        var freq = new Dictionary<int, int>();
        foreach (int x in nums) freq[x] = freq.GetValueOrDefault(x) + 1;
        int n = nums.Length;
        int result = 0;
        int before = 0; // how many elements belong to the groups already processed
        // Pick one element from an earlier group, one from this group and one
        // from a later group: every triplet of three different values is
        // counted exactly once, with its middle value as "this group".
        foreach (int c in freq.Values)
        {
            int after = n - before - c;
            result += before * c * after;
            before += c;
        }
        return result;
    }
}
