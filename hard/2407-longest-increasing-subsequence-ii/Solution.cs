public class Solution
{
    private int[] tree = Array.Empty<int>();
    private int size;

    public int LengthOfLIS(int[] nums, int k)
    {
        int top = nums.Max();
        size = 1;
        while (size <= top) size *= 2;
        tree = new int[2 * size]; // tree[size + v] = best length ending with value v

        int best = 0;
        foreach (int v in nums)
        {
            int cur = Query(Math.Max(0, v - k), v - 1) + 1;
            best = Math.Max(best, cur);
            int i = size + v;
            if (tree[i] < cur)
            {
                tree[i] = cur;
                for (i >>= 1; i > 0; i >>= 1) tree[i] = Math.Max(tree[2 * i], tree[2 * i + 1]);
            }
        }
        return best;
    }

    private int Query(int lo, int hi) // max over values lo..hi inclusive
    {
        int res = 0;
        lo += size;
        hi += size + 1;
        while (lo < hi)
        {
            if ((lo & 1) == 1) res = Math.Max(res, tree[lo++]);
            if ((hi & 1) == 1) res = Math.Max(res, tree[--hi]);
            lo >>= 1;
            hi >>= 1;
        }
        return res;
    }
}
