public class Solution
{
    public int[] CountPoints(int[][] points, int[][] queries)
    {
        var answer = new int[queries.Length];
        for (int q = 0; q < queries.Length; q++)
        {
            int cx = queries[q][0], cy = queries[q][1], r = queries[q][2];
            int r2 = r * r;
            int count = 0;
            foreach (var p in points)
            {
                int dx = p[0] - cx, dy = p[1] - cy;
                if (dx * dx + dy * dy <= r2) count++; // compare squared distances, no sqrt
            }
            answer[q] = count;
        }
        return answer;
    }
}
