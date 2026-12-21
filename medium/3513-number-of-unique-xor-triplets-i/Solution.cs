public class Solution
{
    public int UniqueXorTriplets(int[] nums)
    {
        int n = nums.Length;
        if (n <= 2) return n;
        // with 1..n (n >= 3) every value below the next power of two is reachable
        int bits = 0;
        while ((n >> bits) != 0) bits++;
        return 1 << bits;
    }
}
