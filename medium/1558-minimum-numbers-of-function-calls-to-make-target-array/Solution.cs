public class Solution
{
    public int MinOperations(int[] nums)
    {
        int increments = 0; // one +1 call per set bit, done per element
        int highest = 0;    // largest bit length; doublings are shared by all elements
        foreach (int value in nums)
        {
            int x = value, len = 0;
            while (x > 0)
            {
                increments += x & 1;
                x >>= 1;
                len++;
            }
            if (len > highest) highest = len;
        }
        return increments + Math.Max(highest - 1, 0);
    }
}
