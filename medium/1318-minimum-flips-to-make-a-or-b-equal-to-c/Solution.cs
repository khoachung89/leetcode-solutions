public class Solution
{
    public int MinFlips(int a, int b, int c)
    {
        int flips = 0;
        while (a != 0 || b != 0 || c != 0)
        {
            int x = a & 1, y = b & 1, z = c & 1;
            if (z == 1) flips += (x == 0 && y == 0) ? 1 : 0; // need at least one 1
            else flips += x + y; // every 1 must become 0
            a >>= 1; b >>= 1; c >>= 1;
        }
        return flips;
    }
}
