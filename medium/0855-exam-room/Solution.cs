public class ExamRoom
{
    private readonly int n;
    private readonly List<int> taken = new(); // occupied seats, sorted

    public ExamRoom(int n)
    {
        this.n = n;
    }

    public int Seat()
    {
        int seat = 0;
        int at = 0; // where seat goes in the sorted list
        if (taken.Count > 0)
        {
            // candidate 1: the first seat (distance to the first student)
            int best = taken[0];
            // candidate 2: the middle of each gap; strict > keeps the lowest seat on ties
            for (int k = 0; k + 1 < taken.Count; k++)
            {
                int d = (taken[k + 1] - taken[k]) / 2;
                if (d > best)
                {
                    best = d;
                    seat = taken[k] + d;
                    at = k + 1;
                }
            }
            // candidate 3: the last seat
            if (n - 1 - taken[taken.Count - 1] > best)
            {
                seat = n - 1;
                at = taken.Count;
            }
        }
        taken.Insert(at, seat);
        return seat;
    }

    public void Leave(int p)
    {
        taken.RemoveAt(taken.BinarySearch(p));
    }
}
