public class Solution
{
    public int[][] ReconstructQueue(int[][] people)
    {
        // Tallest first; among equal heights, smaller k first.
        var sorted = people.OrderByDescending(p => p[0]).ThenBy(p => p[1]);
        var queue = new List<int[]>();
        foreach (var p in sorted) queue.Insert(p[1], p);
        return queue.ToArray();
    }
}
