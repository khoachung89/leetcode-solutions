public class Solution
{
    public double MaxAverageRatio(int[][] classes, int extraStudents)
    {
        // How much the ratio of a class rises if one passing student joins.
        static double Gain(int p, int t) => (double)(t - p) / ((double)t * (t + 1));

        // PriorityQueue is a min-heap, so the priority is the negated gain.
        var pq = new PriorityQueue<(int p, int t), double>();
        foreach (var c in classes) pq.Enqueue((c[0], c[1]), -Gain(c[0], c[1]));
        for (int s = 0; s < extraStudents; s++)
        {
            var (p, t) = pq.Dequeue();
            p++;
            t++;
            pq.Enqueue((p, t), -Gain(p, t));
        }
        double sum = 0;
        while (pq.Count > 0)
        {
            var (p, t) = pq.Dequeue();
            sum += (double)p / t;
        }
        return sum / classes.Length;
    }
}
