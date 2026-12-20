public class Solution
{
    public double AngleClock(int hour, int minutes)
    {
        // Minute hand: 6 degrees per minute. Hour hand: 30 per hour plus 0.5 per minute.
        double minuteAngle = 6.0 * minutes;
        double hourAngle = 30.0 * (hour % 12) + 0.5 * minutes;
        double diff = Math.Abs(hourAngle - minuteAngle);
        return Math.Min(diff, 360.0 - diff); // the smaller of the two arcs
    }
}
