public class Solution
{
    private const int BITS = 15;
    private int[][] child = Array.Empty<int[]>();
    private int[] cnt = Array.Empty<int>();
    private int nodes;

    private void Update(int x, int d)
    {
        int v = 0;
        for (int b = BITS - 1; b >= 0; b--)
        {
            int bit = (x >> b) & 1;
            if (child[bit][v] == 0) child[bit][v] = nodes++;
            v = child[bit][v];
            cnt[v] += d;
        }
    }

    private int BestWith(int x)
    {
        int v = 0, res = 0;
        for (int b = BITS - 1; b >= 0; b--)
        {
            int want = ((x >> b) & 1) ^ 1;
            int w = child[want][v];
            if (w != 0 && cnt[w] > 0)
            {
                res |= 1 << b;
                v = w;
            }
            else
            {
                v = child[want ^ 1][v];
            }
        }
        return res;
    }

    public int MaxXor(int[] nums, int k)
    {
        int n = nums.Length;
        int size = (n + 1) * (BITS + 1) + 1;
        child = new[] { new int[size], new int[size] };
        cnt = new int[size];
        nodes = 1;
        var prefix = new int[n + 1];
        for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] ^ nums[i];

        var maxq = new LinkedList<int>();
        var minq = new LinkedList<int>();
        int left = 0, ans = 0;
        for (int r = 0; r < n; r++)
        {
            int x = nums[r];
            while (maxq.Count > 0 && nums[maxq.Last!.Value] <= x) maxq.RemoveLast();
            maxq.AddLast(r);
            while (minq.Count > 0 && nums[minq.Last!.Value] >= x) minq.RemoveLast();
            minq.AddLast(r);
            Update(prefix[r], 1); // start index r becomes available
            while (nums[maxq.First!.Value] - nums[minq.First!.Value] > k)
            {
                Update(prefix[left], -1);
                left++;
                if (maxq.First.Value < left) maxq.RemoveFirst();
                if (minq.First.Value < left) minq.RemoveFirst();
            }
            ans = Math.Max(ans, BestWith(prefix[r + 1]));
        }
        return ans;
    }
}
