public class Solution
{
    public int FindCrossingTime(int n, int k, int[][] time)
    {
        // time[i] = [right, pick, left, put]; the least efficient waiter (larger right + left,
        // then larger index) crosses first. PriorityQueue is a min-heap, so the waiting queues
        // use the negated pair (right + left, i) packed into one long.
        long WaitKey(int i) => -((long)(time[i][0] + time[i][2]) * 100000 + i);
        var waitLeft = new PriorityQueue<int, long>();
        var waitRight = new PriorityQueue<int, long>();
        var busyLeft = new PriorityQueue<int, int>();  // priority = time the worker finishes putting
        var busyRight = new PriorityQueue<int, int>(); // priority = time the worker finishes picking
        for (int i = 0; i < k; i++) waitLeft.Enqueue(i, WaitKey(i));
        int now = 0;
        while (true)
        {
            while (busyLeft.TryPeek(out int a, out int fa) && fa <= now)
            {
                busyLeft.Dequeue();
                waitLeft.Enqueue(a, WaitKey(a));
            }
            while (busyRight.TryPeek(out int b, out int fb) && fb <= now)
            {
                busyRight.Dequeue();
                waitRight.Enqueue(b, WaitKey(b));
            }

            if (waitRight.Count > 0)
            {
                int i = waitRight.Dequeue();
                now += time[i][2];
                if (n == 0 && waitRight.Count == 0 && busyRight.Count == 0) return now;
                busyLeft.Enqueue(i, now + time[i][3]);
            }
            else if (n > 0 && waitLeft.Count > 0)
            {
                int i = waitLeft.Dequeue();
                now += time[i][0];
                n--;
                busyRight.Enqueue(i, now + time[i][1]);
            }
            else
            {
                int next = int.MaxValue;
                if (busyLeft.TryPeek(out _, out int pl)) next = pl;
                if (busyRight.TryPeek(out _, out int pr)) next = Math.Min(next, pr);
                now = next;
            }
        }
    }
}
