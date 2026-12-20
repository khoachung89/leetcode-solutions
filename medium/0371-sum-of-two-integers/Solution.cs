public class Solution
{
    public int GetSum(int a, int b)
    {
        while (b != 0)
        {
            int carry = (a & b) << 1; // positions that produce a carry
            a ^= b; // sum without the carries
            b = carry;
        }
        return a;
    }
}
