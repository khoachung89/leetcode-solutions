public class Solution
{
    public int BinaryGap(int n)
    {
        int best = 0;
        int last = -1; // position of the previous 1 bit, -1 before the first one
        for (int pos = 0; n > 0; pos++, n >>= 1)
        {
            if ((n & 1) == 1)
            {
                if (last >= 0) best = Math.Max(best, pos - last);
                last = pos;
            }
        }
        return best;
    }
}
