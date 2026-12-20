public class Solution
{
    public int[] ConstructRectangle(int area)
    {
        int w = (int)Math.Sqrt(area); // widest width that is not larger than the length
        while (area % w != 0) w--;
        return new[] { area / w, w };
    }
}
