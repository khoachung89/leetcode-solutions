public class Solution
{
    public int CalPoints(string[] operations)
    {
        var scores = new List<int>(); // a stack of the valid scores so far
        foreach (var op in operations)
        {
            if (op == "+") scores.Add(scores[^1] + scores[^2]);
            else if (op == "D") scores.Add(2 * scores[^1]);
            else if (op == "C") scores.RemoveAt(scores.Count - 1);
            else scores.Add(int.Parse(op));
        }
        return scores.Sum();
    }
}
