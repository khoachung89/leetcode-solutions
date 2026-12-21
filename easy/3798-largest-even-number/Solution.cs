public class Solution
{
    public string LargestEven(string s)
    {
        // keep everything up to the last '2'; any other choice is shorter or smaller
        return s.Substring(0, s.LastIndexOf('2') + 1);
    }
}
