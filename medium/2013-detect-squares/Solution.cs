public class DetectSquares
{
    private const int Size = 1001; // coordinates are in 0..1000
    private readonly int[] cnt = new int[Size * Size]; // cnt[x * Size + y] = copies of (x, y)
    private readonly List<int>[] cols = new List<int>[Size]; // distinct y values in column x

    public DetectSquares()
    {
        for (int i = 0; i < Size; i++) cols[i] = new List<int>();
    }

    public void Add(int[] point)
    {
        int x = point[0], y = point[1];
        if (cnt[x * Size + y] == 0) cols[x].Add(y);
        cnt[x * Size + y]++;
    }

    public int Count(int[] point)
    {
        int x = point[0], y = point[1];
        int total = 0;
        foreach (int py in cols[x])
        {
            int d = py - y;
            if (d == 0) continue;
            int sameCol = cnt[x * Size + py];
            foreach (int nx in new[] { x + d, x - d })
                if (nx >= 0 && nx < Size) total += sameCol * cnt[nx * Size + y] * cnt[nx * Size + py];
        }
        return total;
    }
}
