public class Solution
{
    public int MinimumOneBitOperations(int n)
    {
        // The operations walk the Gray code sequence, so the answer is the index of n in it:
        // the inverse Gray code, n ^ (n >> 1) ^ (n >> 2) ^ ...
        int ans = 0;
        while (n > 0)
        {
            ans ^= n;
            n >>= 1;
        }
        return ans;
    }
}
