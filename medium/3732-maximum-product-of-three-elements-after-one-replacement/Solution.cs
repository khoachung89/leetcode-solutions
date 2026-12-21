public class Solution
{
    public long MaxProduct(int[] nums)
    {
        // the replaced element becomes +-100000, the other two are the largest absolute values
        long a = 0, b = 0;
        foreach (int x in nums)
        {
            long v = Math.Abs((long)x);
            if (v > a)
            {
                b = a;
                a = v;
            }
            else if (v > b)
            {
                b = v;
            }
        }
        return a * b * 100000;
    }
}
