public class Solution
{
    public int MinGenerations(int[][] points, int[] target)
    {
        static int Code(int x, int y, int z) => x * 49 + y * 7 + z; // coordinates are in 0..6
        var have = new HashSet<int>();
        foreach (var p in points) have.Add(Code(p[0], p[1], p[2]));
        int goal = Code(target[0], target[1], target[2]);
        int k = 0;
        while (!have.Contains(goal))
        {
            var pts = have.ToArray();
            var fresh = new HashSet<int>();
            for (int i = 0; i < pts.Length; i++)
            {
                int ax = pts[i] / 49, ay = pts[i] / 7 % 7, az = pts[i] % 7;
                for (int j = i + 1; j < pts.Length; j++)
                {
                    int bx = pts[j] / 49, by = pts[j] / 7 % 7, bz = pts[j] % 7;
                    int c = Code((ax + bx) / 2, (ay + by) / 2, (az + bz) / 2);
                    if (!have.Contains(c)) fresh.Add(c);
                }
            }
            if (fresh.Count == 0) return -1;
            have.UnionWith(fresh);
            k++;
        }
        return k;
    }
}
