public class Solution
{
    public int DuplicateNumbersXOR(int[] nums)
    {
        var seen = new HashSet<int>();
        int result = 0;
        foreach (int x in nums)
        {
            if (!seen.Add(x)) result ^= x;
        }
        return result;
    }
}
