public class Solution
{
    private const int Bits = 15; // values are below 2^15
    private int[,] child = new int[1, 2];
    private int[] cnt = new int[1];
    private int size;

    private void Insert(int x)
    {
        int node = 0;
        for (int b = Bits - 1; b >= 0; b--)
        {
            int bit = (x >> b) & 1;
            if (child[node, bit] == 0) child[node, bit] = size++;
            node = child[node, bit];
            cnt[node]++;
        }
    }

    // how many inserted y have (x ^ y) < limit
    private int Less(int x, int limit)
    {
        int node = 0, total = 0;
        for (int b = Bits - 1; b >= 0; b--)
        {
            int bx = (x >> b) & 1;
            if (((limit >> b) & 1) == 1)
            {
                int same = child[node, bx];
                if (same != 0) total += cnt[same];
                node = child[node, bx ^ 1];
            }
            else
            {
                node = child[node, bx];
            }
            if (node == 0) break;
        }
        return total;
    }

    public int CountPairs(int[] nums, int low, int high)
    {
        int cap = nums.Length * Bits + 1;
        child = new int[cap, 2];
        cnt = new int[cap];
        size = 1; // node 0 is the root; 0 also means "no child"
        int ans = 0;
        foreach (int x in nums)
        {
            ans += Less(x, high + 1) - Less(x, low);
            Insert(x);
        }
        return ans;
    }
}
