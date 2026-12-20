using System.Numerics;

public class Solution
{
    public int[] SortByBits(int[] arr)
    {
        // Sort by (number of set bits, value).
        return arr.OrderBy(x => BitOperations.PopCount((uint)x)).ThenBy(x => x).ToArray();
    }
}
