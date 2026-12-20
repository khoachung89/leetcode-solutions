public class Solution
{
    public int BestRotation(int[] nums)
    {
        int n = nums.Length;
        var diff = new int[n + 1]; // diff[k]: change in score from rotation k-1 to k
        void Add(int lo, int hi) // +1 to every rotation in [lo, hi]
        {
            diff[lo]++;
            diff[hi + 1]--;
        }
        for (int i = 0; i < n; i++)
        {
            // After rotating by k, nums[i] sits at index (i - k) mod n and scores when that index is >= nums[i].
            // Those k form the cyclic range from (i + 1) mod n to (i - nums[i]) mod n.
            int lo = (i + 1) % n, hi = ((i - nums[i]) % n + n) % n;
            if (lo <= hi) Add(lo, hi);
            else
            {
                Add(lo, n - 1);
                Add(0, hi);
            }
        }
        int bestK = 0, best = -1, score = 0;
        for (int k = 0; k < n; k++)
        {
            score += diff[k];
            if (score > best)
            {
                bestK = k;
                best = score;
            }
        }
        return bestK;
    }
}
