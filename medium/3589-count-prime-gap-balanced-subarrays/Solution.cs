public class Solution
{
    public int PrimeSubarray(int[] nums, int k)
    {
        int limit = nums.Max() + 1;
        var isPrime = new bool[limit];
        for (int i = 2; i < limit; i++) isPrime[i] = true;
        for (int i = 2; (long)i * i < limit; i++)
            if (isPrime[i])
                for (int j = i * i; j < limit; j += i) isPrime[j] = false;

        var maxq = new LinkedList<int>(); // prime indexes, values decreasing
        var minq = new LinkedList<int>(); // prime indexes, values increasing
        int left = 0, last = -1, second = -1;
        long total = 0;
        for (int r = 0; r < nums.Length; r++)
        {
            int x = nums[r];
            if (isPrime[x])
            {
                second = last;
                last = r;
                while (maxq.Count > 0 && nums[maxq.Last!.Value] <= x) maxq.RemoveLast();
                maxq.AddLast(r);
                while (minq.Count > 0 && nums[minq.Last!.Value] >= x) minq.RemoveLast();
                minq.AddLast(r);
                // shrink until the primes inside the window are within k of each other
                while (nums[maxq.First!.Value] - nums[minq.First!.Value] > k)
                {
                    left++;
                    if (maxq.First!.Value < left) maxq.RemoveFirst();
                    if (minq.First!.Value < left) minq.RemoveFirst();
                }
            }
            // starts in [left, second] keep the gap rule and include two primes
            if (second >= left) total += second - left + 1;
        }
        return (int)total;
    }
}
