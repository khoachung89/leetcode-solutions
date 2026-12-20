public class Solution
{
    public int SplitArray(int[] nums, int k)
    {
        int PiecesNeeded(long limit)
        {
            int count = 1;
            long current = 0;
            foreach (int x in nums)
            {
                if (current + x > limit)
                {
                    count++;
                    current = 0;
                }
                current += x;
            }
            return count;
        }

        long lo = nums.Max(), hi = nums.Sum(x => (long)x);
        while (lo < hi)
        {
            long mid = lo + (hi - lo) / 2;
            if (PiecesNeeded(mid) <= k) hi = mid;
            else lo = mid + 1;
        }
        return (int)lo;
    }
}
