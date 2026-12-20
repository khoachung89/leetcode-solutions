public class Solution
{
    public int MaxHeight(int[][] cuboids)
    {
        // Rotate every cuboid so its largest side is the height, then sort.
        var boxes = cuboids.Select(c => c.OrderBy(v => v).ToArray()).ToList();
        boxes.Sort((p, q) =>
        {
            if (p[0] != q[0]) return p[0].CompareTo(q[0]);
            if (p[1] != q[1]) return p[1].CompareTo(q[1]);
            return p[2].CompareTo(q[2]);
        });
        int n = boxes.Count;
        var dp = new int[n]; // dp[i] = tallest stack whose top box is boxes[i]
        int best = 0;
        for (int i = 0; i < n; i++)
        {
            var bi = boxes[i];
            dp[i] = bi[2];
            for (int j = 0; j < i; j++)
            {
                var bj = boxes[j];
                if (bj[0] <= bi[0] && bj[1] <= bi[1] && bj[2] <= bi[2])
                    dp[i] = Math.Max(dp[i], dp[j] + bi[2]);
            }
            best = Math.Max(best, dp[i]);
        }
        return best;
    }
}
