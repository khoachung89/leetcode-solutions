public class Solution
{
    public int NumberOfPoints(IList<IList<int>> nums)
    {
        int top = 0;
        foreach (var car in nums) top = Math.Max(top, car[1]);
        var diff = new int[top + 2]; // difference array over the points
        foreach (var car in nums)
        {
            diff[car[0]]++;
            diff[car[1] + 1]--;
        }
        int covered = 0, running = 0;
        for (int p = 0; p <= top; p++)
        {
            running += diff[p];
            if (running > 0) covered++;
        }
        return covered;
    }
}
