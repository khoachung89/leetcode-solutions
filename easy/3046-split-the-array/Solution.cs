public class Solution
{
    public bool IsPossibleToSplit(int[] nums)
    {
        // each half takes a value at most once, so no value may appear more than twice
        var count = new Dictionary<int, int>();
        foreach (int x in nums)
        {
            count.TryGetValue(x, out int c);
            if (++c > 2) return false;
            count[x] = c;
        }
        return true;
    }
}
