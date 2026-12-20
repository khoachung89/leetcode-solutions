public class Solution
{
    public int ArithmeticTriplets(int[] nums, int diff)
    {
        var seen = new HashSet<int>();
        int count = 0;
        foreach (int x in nums) // nums is strictly increasing
        {
            if (seen.Contains(x - diff) && seen.Contains(x - 2 * diff)) count++;
            seen.Add(x);
        }
        return count;
    }
}
