public class Solution
{
    public int DigArtifacts(int n, int[][] artifacts, int[][] dig)
    {
        var dug = new HashSet<long>();
        foreach (var d in dig) dug.Add((long)d[0] * n + d[1]);
        int count = 0;
        foreach (var a in artifacts)
        {
            bool whole = true;
            for (int r = a[0]; r <= a[2] && whole; r++)
            {
                for (int c = a[1]; c <= a[3]; c++)
                {
                    if (!dug.Contains((long)r * n + c)) { whole = false; break; }
                }
            }
            if (whole) count++;
        }
        return count;
    }
}
