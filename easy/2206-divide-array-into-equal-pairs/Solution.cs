public class Solution
{
    public bool DivideArray(int[] nums)
    {
        var counts = new int[501];
        foreach (int x in nums) counts[x]++;
        foreach (int c in counts)
        {
            if (c % 2 != 0) return false;
        }
        return true;
    }
}
