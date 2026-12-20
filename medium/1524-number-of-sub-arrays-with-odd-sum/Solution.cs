public class Solution
{
    public int NumOfSubarrays(int[] arr)
    {
        const long MOD = 1_000_000_007;
        long even = 1, odd = 0; // prefix sums seen so far by parity (the empty prefix is even)
        int parity = 0;
        long total = 0;
        foreach (int x in arr)
        {
            parity ^= x & 1;
            if (parity == 1)
            {
                total += even; // odd prefix pairs with every earlier even prefix
                odd++;
            }
            else
            {
                total += odd;
                even++;
            }
        }
        return (int)(total % MOD);
    }
}
