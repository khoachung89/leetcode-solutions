public class Robot
{
    private readonly int w, h, perimeter;
    private int idx; // distance travelled along the border from (0, 0), counter-clockwise
    private bool moved;

    public Robot(int width, int height)
    {
        w = width;
        h = height;
        perimeter = 2 * (width - 1) + 2 * (height - 1);
    }

    public void Step(int num)
    {
        if (num > 0)
        {
            moved = true;
            idx = (int)((idx + (long)num) % perimeter);
        }
    }

    public int[] GetPos()
    {
        int i = idx;
        if (i < w) return new[] { i, 0 }; // bottom edge
        i -= w - 1;
        if (i < h) return new[] { w - 1, i }; // right edge
        i -= h - 1;
        if (i < w) return new[] { w - 1 - i, h - 1 }; // top edge, going west
        i -= w - 1;
        return new[] { 0, h - 1 - i }; // left edge, going south
    }

    public string GetDir()
    {
        int i = idx;
        if (i == 0) return moved ? "South" : "East"; // a full lap arrives moving south
        if (i <= w - 1) return "East";
        if (i <= (w - 1) + (h - 1)) return "North";
        if (i <= 2 * (w - 1) + (h - 1)) return "West";
        return "South";
    }
}
