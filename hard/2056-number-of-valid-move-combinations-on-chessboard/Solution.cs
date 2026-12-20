public class Solution
{
    private const int Steps = 7;
    private static readonly int[][] Orthogonal = { new[] { 1, 0 }, new[] { -1, 0 }, new[] { 0, 1 }, new[] { 0, -1 } };
    private static readonly int[][] Diagonal = { new[] { 1, 1 }, new[] { 1, -1 }, new[] { -1, 1 }, new[] { -1, -1 } };

    private List<int[]>[] options = Array.Empty<List<int[]>>();
    private readonly List<int[]> chosen = new();

    public int CountCombinations(string[] pieces, int[][] positions)
    {
        options = new List<int[]>[pieces.Length];
        for (int i = 0; i < pieces.Length; i++)
            options[i] = MovesOf(pieces[i], positions[i][0] - 1, positions[i][1] - 1);
        chosen.Clear();
        return Count(0);
    }

    private static List<int[]> MovesOf(string piece, int r, int c)
    {
        IEnumerable<int[]> dirs = piece switch
        {
            "rook" => Orthogonal,
            "bishop" => Diagonal,
            _ => Orthogonal.Concat(Diagonal),
        };
        var moves = new List<int[]> { Enumerable.Repeat(r * 8 + c, Steps).ToArray() };
        foreach (var d in dirs)
        {
            for (int dist = 1; InBoard(r + d[0] * dist) && InBoard(c + d[1] * dist); dist++)
            {
                var path = new int[Steps];
                for (int t = 1; t <= Steps; t++)
                {
                    int step = Math.Min(t, dist);
                    path[t - 1] = (r + d[0] * step) * 8 + (c + d[1] * step);
                }
                moves.Add(path);
            }
        }
        return moves;
    }

    private static bool InBoard(int x) => x >= 0 && x < 8;

    private static bool Clash(int[] a, int[] b)
    {
        for (int t = 0; t < Steps; t++)
            if (a[t] == b[t]) return true;
        return false;
    }

    private int Count(int i)
    {
        if (i == options.Length) return 1;
        int total = 0;
        foreach (var move in options[i])
        {
            bool ok = true;
            foreach (var other in chosen)
            {
                if (Clash(move, other)) { ok = false; break; }
            }
            if (!ok) continue;
            chosen.Add(move);
            total += Count(i + 1);
            chosen.RemoveAt(chosen.Count - 1);
        }
        return total;
    }
}
