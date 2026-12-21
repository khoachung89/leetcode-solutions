public class Solution
{
    public int MaxHeightOfTriangle(int red, int blue) =>
        Math.Max(Build(red, blue), Build(blue, red));

    private static int Build(int first, int second)
    {
        var have = new[] { first, second }; // balls for odd rows, balls for even rows
        int h = 0;
        while (have[h % 2] >= h + 1)
        {
            have[h % 2] -= h + 1;
            h++;
        }
        return h;
    }
}
