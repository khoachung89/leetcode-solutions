public class Solution
{
    public int NumberOfWeakCharacters(int[][] properties)
    {
        // attack descending; equal attacks by defense ascending, so a character
        // never counts as weak because of someone with the same attack
        Array.Sort(properties, (x, y) => x[0] != y[0] ? y[0].CompareTo(x[0]) : x[1].CompareTo(y[1]));
        int bestDefense = 0, weak = 0;
        foreach (var p in properties)
        {
            if (p[1] < bestDefense) weak++;
            else bestDefense = p[1];
        }
        return weak;
    }
}
