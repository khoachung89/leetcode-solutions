public class Solution
{
    public int ElevatorRequests(int n, int[] requests)
    {
        int total = 0, floor = 0;
        foreach (int r in requests)
        {
            total += Math.Abs(r - floor);
            floor = r;
        }
        return total;
    }
}
