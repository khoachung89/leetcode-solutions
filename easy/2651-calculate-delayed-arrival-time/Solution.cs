public class Solution
{
    public int FindDelayedArrivalTime(int arrivalTime, int delayedTime)
    {
        // Hours wrap around a 24-hour clock.
        return (arrivalTime + delayedTime) % 24;
    }
}
