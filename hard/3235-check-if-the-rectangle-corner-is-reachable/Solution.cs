public class Solution
{
    private long X, Y;

    public bool CanReachCorner(int xCorner, int yCorner, int[][] circles)
    {
        X = xCorner;
        Y = yCorner;
        int n = circles.Length;
        foreach (var c in circles)
        {
            if (Covers(c[0], c[1], c[2], 0, 0) || Covers(c[0], c[1], c[2], X, Y)) return false;
        }
        var seen = new bool[n];
        for (int s = 0; s < n; s++)
        {
            if (seen[s] || !TouchesTopLeft(circles[s])) continue;
            seen[s] = true;
            var stack = new Stack<int>();
            stack.Push(s);
            while (stack.Count > 0)
            {
                int i = stack.Pop();
                if (TouchesBottomRight(circles[i])) return false;
                for (int j = 0; j < n; j++)
                {
                    if (!seen[j] && Linked(circles[i], circles[j]))
                    {
                        seen[j] = true;
                        stack.Push(j);
                    }
                }
            }
        }
        return true;
    }

    private static bool Covers(long cx, long cy, long r, long px, long py) =>
        (cx - px) * (cx - px) + (cy - py) * (cy - py) <= r * r;

    private bool TouchesTopLeft(int[] c)
    {
        long x = c[0], y = c[1], r = c[2];
        return (x <= X && Math.Abs(y - Y) <= r) || (y <= Y && x <= r) || (y > Y && Covers(x, y, r, 0, Y));
    }

    private bool TouchesBottomRight(int[] c)
    {
        long x = c[0], y = c[1], r = c[2];
        return (y <= Y && Math.Abs(x - X) <= r) || (x <= X && y <= r) || (x > X && Covers(x, y, r, X, 0));
    }

    private bool Linked(int[] a, int[] b)
    {
        long x1 = a[0], y1 = a[1], r1 = a[2], x2 = b[0], y2 = b[1], r2 = b[2];
        long dx = x1 - x2, dy = y1 - y2, rs = r1 + r2;
        if (dx * dx + dy * dy > rs * rs) return false;
        return x1 * r2 + x2 * r1 < rs * X && y1 * r2 + y2 * r1 < rs * Y;
    }
}
