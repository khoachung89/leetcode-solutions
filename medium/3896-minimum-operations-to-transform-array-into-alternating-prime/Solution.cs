public class Solution
{
    public int MinOperations(int[] nums)
    {
        int limit = nums.Max() + 200; // the next prime after any value <= 10^5 is well within this
        var isPrime = new bool[limit + 1];
        Array.Fill(isPrime, true);
        isPrime[0] = isPrime[1] = false;
        for (int i = 2; (long)i * i <= limit; i++)
        {
            if (isPrime[i]) for (int j = i * i; j <= limit; j += i) isPrime[j] = false;
        }
        // nextPrime[x] = smallest prime >= x
        var nextPrime = new int[limit + 2];
        nextPrime[limit + 1] = limit + 1; // sentinel, never reached in practice
        for (int x = limit; x >= 0; x--) nextPrime[x] = isPrime[x] ? x : nextPrime[x + 1];
        int ops = 0;
        for (int i = 0; i < nums.Length; i++)
        {
            int x = nums[i];
            if (i % 2 == 0) ops += nextPrime[x] - x;
            else if (isPrime[x]) ops += x == 2 ? 2 : 1; // 2 -> 4; any odd prime + 1 is even and > 2
        }
        return ops;
    }
}
