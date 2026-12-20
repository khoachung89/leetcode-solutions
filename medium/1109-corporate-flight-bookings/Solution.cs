public class Solution
{
    public int[] CorpFlightBookings(int[][] bookings, int n)
    {
        // diff[i] = seats on flight i+1 minus seats on flight i (0-based, one spare slot)
        var diff = new int[n + 1];
        foreach (var b in bookings)
        {
            diff[b[0] - 1] += b[2];
            diff[b[1]] -= b[2]; // flight last+1 no longer gets these seats
        }
        var answer = new int[n];
        int running = 0;
        for (int i = 0; i < n; i++)
        {
            running += diff[i];
            answer[i] = running;
        }
        return answer;
    }
}
