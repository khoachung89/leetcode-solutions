public class Solution
{
    public int CountSpecialIntegers(int[] nums)
    {
        var first = new Dictionary<int, int>();
        var last = new Dictionary<int, int>();
        var count = new Dictionary<int, int>();
        for (int i = 0; i < nums.Length; i++)
        {
            int x = nums[i];
            if (!first.ContainsKey(x)) first[x] = i;
            last[x] = i;
            count[x] = count.GetValueOrDefault(x) + 1;
        }
        // one block <=> the span from first to last occurrence holds only x
        return count.Count(kv => last[kv.Key] - first[kv.Key] + 1 == kv.Value);
    }
}
