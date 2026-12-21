public class BusBooking
{
    // cost[row * 4 + seat] = cost paid when the seat was booked, 0 if free
    private readonly int[] cost;
    private int total;
    private int booked;

    public BusBooking(int n)
    {
        cost = new int[(n + 1) * 4];
    }

    public void Toggle(string seat)
    {
        int col = seat[0] - 'A'; // A=0, B=1, C=2, D=3
        int row = int.Parse(seat.Substring(1));
        int idx = row * 4 + col;
        if (cost[idx] != 0)
        {
            total -= cost[idx];
            cost[idx] = 0;
            booked--;
            return;
        }
        int c = 1;
        if (col == 0 && cost[row * 4 + 1] != 0) c = 3;
        else if (col == 3 && cost[row * 4 + 2] != 0) c = 3;
        cost[idx] = c;
        total += c;
        booked++;
    }

    public int GetTotalTime() => total;

    // book every window seat before its middle neighbour: each seat costs 1
    public int GetMinTime() => booked;
}
