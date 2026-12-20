public class Solution
{
    public IList<int> TopStudents(string[] positive_feedback, string[] negative_feedback, string[] report, int[] student_id, int k)
    {
        var weight = new Dictionary<string, int>();
        foreach (var w in positive_feedback) weight[w] = 3;
        foreach (var w in negative_feedback) weight[w] = -1;
        var scored = new (int points, int id)[report.Length];
        for (int i = 0; i < report.Length; i++)
        {
            int points = 0;
            foreach (var word in report[i].Split(' '))
                if (weight.TryGetValue(word, out int v)) points += v;
            scored[i] = (points, student_id[i]);
        }
        // higher points first, then smaller id
        Array.Sort(scored, (x, y) => x.points != y.points ? y.points.CompareTo(x.points) : x.id.CompareTo(y.id));
        return scored.Take(k).Select(s => s.id).ToList();
    }
}
