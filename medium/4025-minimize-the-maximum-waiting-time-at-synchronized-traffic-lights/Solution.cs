public class Solution
{
    public int MinPenalty(int period, int[] lights, int[] arrivalTime)
    {
        // A longer green phase is never worse for any car, so every car takes the longest one.
        int green = lights.Max();
        int worst = 0;
        foreach (int t in arrivalTime)
        {
            int r = t % period;
            if (r >= green) worst = Math.Max(worst, period - r);
        }
        return worst;
    }
}
