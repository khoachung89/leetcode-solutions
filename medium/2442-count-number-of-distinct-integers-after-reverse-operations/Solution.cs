public class Solution
{
    public int CountDistinctIntegers(int[] nums)
    {
        var seen = new HashSet<int>(nums);
        foreach (int value in nums)
        {
            int x = value, r = 0;
            while (x > 0)
            {
                r = r * 10 + x % 10;
                x /= 10;
            }
            seen.Add(r);
        }
        return seen.Count;
    }
}
