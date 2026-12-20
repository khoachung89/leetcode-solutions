public class Solution
{
    public int RepeatedNTimes(int[] nums)
    {
        // Every other value appears once, so the first value seen twice is the answer.
        var seen = new HashSet<int>();
        foreach (int x in nums)
        {
            if (!seen.Add(x)) return x;
        }
        return -1;
    }
}
