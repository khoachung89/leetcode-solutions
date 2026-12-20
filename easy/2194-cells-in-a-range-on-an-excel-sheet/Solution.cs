public class Solution
{
    public IList<string> CellsInRange(string s)
    {
        // format "<col><row>:<col><row>"
        var result = new List<string>();
        for (char c = s[0]; c <= s[3]; c++) // columns outer: column-major order
            for (char r = s[1]; r <= s[4]; r++)
                result.Add($"{c}{r}");
        return result;
    }
}
