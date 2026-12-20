public class Solution
{
    public int[][] FloodFill(int[][] image, int sr, int sc, int color)
    {
        int start = image[sr][sc];
        if (start == color) return image; // nothing to change (and avoids looping forever)
        int rows = image.Length, cols = image[0].Length;
        int[] dr = { 1, -1, 0, 0 }, dc = { 0, 0, 1, -1 };
        image[sr][sc] = color;
        var stack = new Stack<(int r, int c)>();
        stack.Push((sr, sc));
        while (stack.Count > 0)
        {
            var (r, c) = stack.Pop();
            for (int d = 0; d < 4; d++)
            {
                int nr = r + dr[d], nc = c + dc[d];
                if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && image[nr][nc] == start)
                {
                    image[nr][nc] = color;
                    stack.Push((nr, nc));
                }
            }
        }
        return image;
    }
}
