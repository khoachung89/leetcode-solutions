public class Solution
{
    public int MinOperations(int[] nums)
    {
        int ops = 0;
        foreach (int x in nums)
        {
            // after `ops` suffix flips, x currently reads as x ^ (ops & 1)
            if ((x ^ (ops & 1)) == 0) ops++;
        }
        return ops;
    }
}
