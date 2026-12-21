public class Solution
{
    const int High = 19; // values are below 2^20
    // Binary trie in flat lists; cnt counts how many window values pass through a node.
    readonly List<int> zero = new List<int> { 0 }, one = new List<int> { 0 }, cnt = new List<int> { 0 };

    void Update(int v, int d)
    {
        int node = 0;
        for (int b = High; b >= 0; b--)
        {
            var arr = ((v >> b) & 1) == 1 ? one : zero;
            if (arr[node] == 0)
            {
                arr[node] = zero.Count;
                zero.Add(0); one.Add(0); cnt.Add(0);
            }
            node = arr[node];
            cnt[node] += d;
        }
    }

    int BestXor(int v)
    {
        int node = 0, res = 0;
        for (int b = High; b >= 0; b--)
        {
            int bit = (v >> b) & 1;
            int want = bit == 1 ? zero[node] : one[node];
            if (want != 0 && cnt[want] > 0)
            {
                res |= 1 << b;
                node = want;
            }
            else
            {
                node = bit == 1 ? one[node] : zero[node];
            }
        }
        return res;
    }

    public int MaximumStrongPairXor(int[] nums)
    {
        var a = (int[])nums.Clone();
        Array.Sort(a);
        int best = 0, left = 0;
        foreach (int y in a)
        {
            Update(y, 1);
            // x pairs strongly with a larger y exactly when 2 * x >= y.
            while (2 * a[left] < y)
            {
                Update(a[left], -1);
                left++;
            }
            best = Math.Max(best, BestXor(y));
        }
        return best;
    }
}
