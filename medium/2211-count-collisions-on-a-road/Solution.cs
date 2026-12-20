public class Solution
{
    public int CountCollisions(string directions)
    {
        int lo = 0, hi = directions.Length - 1;
        while (lo <= hi && directions[lo] == 'L') lo++; // cars escaping to the left never hit anything
        while (hi >= lo && directions[hi] == 'R') hi--; // cars escaping to the right never hit anything
        // Every other moving car eventually stops, scoring 1 point each.
        int count = 0;
        for (int i = lo; i <= hi; i++)
        {
            if (directions[i] != 'S') count++;
        }
        return count;
    }
}
