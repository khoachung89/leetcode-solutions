public class Solution
{
    public int MinMovesToSeat(int[] seats, int[] students)
    {
        // Matching the i-th smallest seat with the i-th smallest student is optimal.
        Array.Sort(seats);
        Array.Sort(students);
        int moves = 0;
        for (int i = 0; i < seats.Length; i++) moves += Math.Abs(seats[i] - students[i]);
        return moves;
    }
}
