public class Solution
{
    public int MaxTaskAssign(int[] tasks, int[] workers, int pills, int strength)
    {
        var ts = (int[])tasks.Clone();
        var ws = (int[])workers.Clone();
        Array.Sort(ts);
        Array.Sort(ws);
        int m = ws.Length;
        var queue = new int[ts.Length]; // deque stored in an array: [head, tail)

        bool Can(int k)
        {
            // the k easiest tasks against the k strongest workers, weakest of them first
            int head = 0, tail = 0, t = 0, left = pills;
            for (int i = m - k; i < m; i++)
            {
                long w = ws[i];
                while (t < k && ts[t] <= w + strength) queue[tail++] = ts[t++];
                if (head == tail) return false;
                if (queue[head] <= w)
                {
                    head++; // no pill needed: take the easiest task
                }
                else
                {
                    if (left == 0) return false;
                    left--;
                    tail--; // with a pill, take the hardest task we can reach
                }
            }
            return true;
        }

        int lo = 0, hi = Math.Min(ts.Length, m);
        while (lo < hi)
        {
            int mid = (lo + hi + 1) / 2;
            if (Can(mid)) lo = mid;
            else hi = mid - 1;
        }
        return lo;
    }
}
