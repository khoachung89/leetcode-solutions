public class Solution
{
    public int SumOfUnique(int[] nums)
    {
        var count = new Dictionary<int, int>();
        foreach (int x in nums) count[x] = count.GetValueOrDefault(x) + 1;
        int sum = 0;
        foreach (var kv in count) if (kv.Value == 1) sum += kv.Key;
        return sum;
    }
}
