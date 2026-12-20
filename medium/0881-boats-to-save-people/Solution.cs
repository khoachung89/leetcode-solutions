public class Solution
{
    public int NumRescueBoats(int[] people, int limit)
    {
        var p = (int[])people.Clone();
        Array.Sort(p);
        int i = 0, j = p.Length - 1, boats = 0;
        while (i <= j)
        {
            // The heaviest person always leaves now; the lightest joins if they fit.
            if (p[i] + p[j] <= limit) i++;
            j--;
            boats++;
        }
        return boats;
    }
}
