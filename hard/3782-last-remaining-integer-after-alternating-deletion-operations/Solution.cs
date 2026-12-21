public class Solution
{
    public long LastInteger(long n)
    {
        // the remaining numbers always form start, start + step, ..., count terms
        long start = 1, step = 1, count = n;
        bool fromLeft = true;
        while (count > 1)
        {
            if (!fromLeft && count % 2 == 0) start += step; // from the right, the first term goes when count is even
            step *= 2;
            count = (count + 1) / 2;
            fromLeft = !fromLeft;
        }
        return start;
    }
}
