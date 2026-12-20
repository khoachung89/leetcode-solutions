public class Solution
{
    public bool CheckIfExist(int[] arr)
    {
        var seen = new HashSet<int>();
        foreach (int x in arr)
        {
            // x pairs with an earlier value that is its double or its half.
            if (seen.Contains(2 * x) || (x % 2 == 0 && seen.Contains(x / 2))) return true;
            seen.Add(x);
        }
        return false;
    }
}
