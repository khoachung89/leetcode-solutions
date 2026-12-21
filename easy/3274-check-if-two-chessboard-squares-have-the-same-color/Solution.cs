public class Solution
{
    public bool CheckTwoChessboards(string coordinate1, string coordinate2)
    {
        // a square's color is the parity of (column + row)
        static int Parity(string c) => (c[0] - 'a' + c[1] - '1') % 2;
        return Parity(coordinate1) == Parity(coordinate2);
    }
}
