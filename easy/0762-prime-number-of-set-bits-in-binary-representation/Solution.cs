using System.Numerics;

public class Solution
{
    public int CountPrimeSetBits(int left, int right)
    {
        // Bit p is set when p is prime: 2, 3, 5, 7, 11, 13, 17, 19.
        const int Primes = 665772;
        int count = 0;
        for (int x = left; x <= right; x++)
            count += (Primes >> BitOperations.PopCount((uint)x)) & 1;
        return count;
    }
}
