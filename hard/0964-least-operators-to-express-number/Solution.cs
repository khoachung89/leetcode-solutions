public class Solution
{
    public int LeastOpsExpressTarget(int x, int target)
    {
        // Write target in base x and decide digit by digit from the lowest.
        // One copy of x^k costs k operators (x/x for k = 0 costs 2), counting its leading sign.
        // pos: cost of building the lower part exactly;
        // neg: cost of building (x^k - lower part), i.e. we overshoot and carry 1 upwards.
        int pos = 0, neg = 0, k = 0;
        while (target > 0)
        {
            int digit = target % x;
            target /= x;
            if (k == 0)
            {
                pos = digit * 2;
                neg = (x - digit) * 2;
            }
            else
            {
                int p = Math.Min(digit * k + pos, (digit + 1) * k + neg);
                int q = Math.Min((x - digit) * k + pos, (x - digit - 1) * k + neg);
                pos = p;
                neg = q;
            }
            k++;
        }
        // Either stop, or pay one more x^k to absorb the carry. Drop the first sign.
        return Math.Min(pos, k + neg) - 1;
    }
}
