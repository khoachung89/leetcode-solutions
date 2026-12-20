public class Solution
{
    public bool CarPooling(int[][] trips, int capacity)
    {
        var change = new int[1002]; // change[x] = passengers boarding minus leaving at km x
        foreach (var t in trips)
        {
            change[t[1]] += t[0];
            change[t[2]] -= t[0]; // they leave at stop, so the seat is free there
        }
        int load = 0;
        foreach (int delta in change)
        {
            load += delta;
            if (load > capacity) return false;
        }
        return true;
    }
}
