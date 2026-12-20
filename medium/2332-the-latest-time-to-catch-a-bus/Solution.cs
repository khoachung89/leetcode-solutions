public class Solution
{
    public int LatestTimeCatchTheBus(int[] buses, int[] passengers, int capacity)
    {
        Array.Sort(buses);
        Array.Sort(passengers);
        int j = 0; // next passenger in line
        int seats = 0;
        foreach (int bus in buses)
        {
            seats = capacity;
            while (seats > 0 && j < passengers.Length && passengers[j] <= bus)
            {
                j++;
                seats--;
            }
        }
        // Last bus has a free seat: arriving at its departure works; else beat the last boarder.
        int ans = seats > 0 ? buses[^1] : passengers[j - 1];
        // Step back past passengers who already hold that exact time.
        while (j > 0 && passengers[j - 1] == ans)
        {
            ans--;
            j--;
        }
        return ans;
    }
}
