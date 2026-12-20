public class Solution
{
    public int MaxOperations(int[] nums, int k)
    {
        var waiting = new Dictionary<int, int>(); // value -> how many copies are still unpaired
        int ops = 0;
        foreach (int x in nums)
        {
            int need = k - x;
            if (waiting.TryGetValue(need, out int c) && c > 0)
            {
                waiting[need] = c - 1;
                ops++;
            }
            else
            {
                waiting[x] = waiting.GetValueOrDefault(x) + 1;
            }
        }
        return ops;
    }
}
