public class Solution
{
    public int CountBalls(int lowLimit, int highLimit)
    {
        var boxes = new int[46]; // digit sums up to 99999 are at most 45
        for (int x = lowLimit; x <= highLimit; x++)
        {
            int s = 0;
            for (int v = x; v > 0; v /= 10) s += v % 10;
            boxes[s]++;
        }
        return boxes.Max();
    }
}
