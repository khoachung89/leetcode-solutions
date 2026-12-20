public class SeatManager
{
    // Seats >= nextSeat have never been handed out; freed holds returned seats,
    // all of them smaller than nextSeat.
    private int nextSeat = 1;
    private readonly PriorityQueue<int, int> freed = new();

    public SeatManager(int n) { }

    public int Reserve()
    {
        if (freed.Count > 0) return freed.Dequeue();
        return nextSeat++;
    }

    public void Unreserve(int seatNumber)
    {
        freed.Enqueue(seatNumber, seatNumber);
    }
}
