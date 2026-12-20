public class Solution
{
    public int RangeBitwiseAnd(int left, int right)
    {
        // The answer is the common binary prefix of left and right, followed by zeros.
        int shift = 0;
        while (left != right)
        {
            left >>= 1;
            right >>= 1;
            shift++;
        }
        return left << shift;
    }
}
