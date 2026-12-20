public class Solution
{
    public int BusyStudent(int[] startTime, int[] endTime, int queryTime)
    {
        int count = 0;
        // A student is busy when the query time falls inside their closed interval.
        for (int i = 0; i < startTime.Length; i++)
            if (startTime[i] <= queryTime && queryTime <= endTime[i]) count++;
        return count;
    }
}
