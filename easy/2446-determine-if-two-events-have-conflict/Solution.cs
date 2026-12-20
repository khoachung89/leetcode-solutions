public class Solution
{
    public bool HaveConflict(string[] event1, string[] event2)
    {
        // "HH:MM" strings compare in time order (ordinal comparison). Two
        // closed intervals meet unless one ends before the other starts.
        return !(string.CompareOrdinal(event1[1], event2[0]) < 0
              || string.CompareOrdinal(event2[1], event1[0]) < 0);
    }
}
