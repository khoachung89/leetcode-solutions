public class Solution
{
    public int MinimumPairRemoval(int[] nums)
    {
        int n = nums.Length;
        var val = new long[n];
        var prv = new int[n];
        var nxt = new int[n];
        var alive = new bool[n];
        for (int i = 0; i < n; i++)
        {
            val[i] = nums[i];
            prv[i] = i - 1;
            nxt[i] = i + 1 < n ? i + 1 : -1;
            alive[i] = true;
        }

        // min-heap of (sum, leftIndex): smallest sum first, then the leftmost pair
        var heap = new PriorityQueue<(long sum, int idx), (long, int)>();
        int bad = 0; // number of adjacent pairs that are out of order
        for (int i = 0; i + 1 < n; i++)
        {
            if (val[i] > val[i + 1]) bad++;
            heap.Enqueue((val[i] + val[i + 1], i), (val[i] + val[i + 1], i));
        }

        int ops = 0;
        while (bad > 0)
        {
            var (s, i) = heap.Dequeue();
            int j = alive[i] ? nxt[i] : -1;
            if (j == -1 || val[i] + val[j] != s) continue; // stale entry
            int p = prv[i], q = nxt[j];
            // remove the contributions of the three pairs that change
            if (p != -1 && val[p] > val[i]) bad--;
            if (val[i] > val[j]) bad--;
            if (q != -1 && val[j] > val[q]) bad--;
            // merge j into i
            val[i] = s;
            alive[j] = false;
            nxt[i] = q;
            if (q != -1) prv[q] = i;
            // add the contributions of the two new pairs
            if (p != -1)
            {
                if (val[p] > val[i]) bad++;
                heap.Enqueue((val[p] + val[i], p), (val[p] + val[i], p));
            }
            if (q != -1)
            {
                if (val[i] > val[q]) bad++;
                heap.Enqueue((val[i] + val[q], i), (val[i] + val[q], i));
            }
            ops++;
        }
        return ops;
    }
}
