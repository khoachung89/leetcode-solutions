public class Solution
{
    public int[] MakeParityAlternating(int[] nums)
    {
        int n = nums.Length;
        var costs = new int[2];
        for (int start = 0; start < 2; start++)
            for (int i = 0; i < n; i++)
                if ((nums[i] & 1) != (start ^ (i & 1))) costs[start]++;
        int best = Math.Min(costs[0], costs[1]);
        long bestRange = long.MaxValue;
        for (int start = 0; start < 2; start++)
        {
            if (costs[start] != best) continue;
            // Candidate values: the element itself, or x - 1 / x + 1 when it must change.
            var points = new List<(long Value, int Owner)>();
            for (int i = 0; i < n; i++)
            {
                long x = nums[i];
                if ((nums[i] & 1) == (start ^ (i & 1))) points.Add((x, i));
                else
                {
                    points.Add((x - 1, i));
                    points.Add((x + 1, i));
                }
            }
            points.Sort((a, b) => a.Value.CompareTo(b.Value));
            var count = new int[n];
            int covered = 0, left = 0;
            foreach (var p in points)
            {
                if (count[p.Owner]++ == 0) covered++;
                while (covered == n)
                {
                    var lo = points[left];
                    bestRange = Math.Min(bestRange, p.Value - lo.Value);
                    if (--count[lo.Owner] == 0) covered--;
                    left++;
                }
            }
        }
        return new[] { best, (int)bestRange };
    }
}
