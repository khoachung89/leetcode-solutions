public class Solution
{
    public long MinEnd(int n, int x)
    {
        long result = x;
        long rest = n - 1; // the last element is the (n-1)-th number above x that keeps x's bits
        long bit = 1;
        while (rest > 0)
        {
            if ((x & bit) == 0)
            {
                // free position: put the next bit of n - 1 here
                if ((rest & 1) == 1) result |= bit;
                rest >>= 1;
            }
            bit <<= 1;
        }
        return result;
    }
}
