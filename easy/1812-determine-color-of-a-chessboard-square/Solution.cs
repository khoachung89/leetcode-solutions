public class Solution
{
    public bool SquareIsWhite(string coordinates)
    {
        int file = coordinates[0] - 'a';
        int rank = coordinates[1] - '1';
        return (file + rank) % 2 == 1;
    }
}
