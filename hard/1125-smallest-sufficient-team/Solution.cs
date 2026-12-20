public class Solution
{
    public int[] SmallestSufficientTeam(string[] req_skills, IList<IList<string>> people)
    {
        var bit = new Dictionary<string, int>();
        for (int i = 0; i < req_skills.Length; i++) bit[req_skills[i]] = i;
        var masks = new int[people.Count];
        for (int i = 0; i < people.Count; i++)
            foreach (var s in people[i])
                if (bit.TryGetValue(s, out int b)) masks[i] |= 1 << b;
        int full = (1 << req_skills.Length) - 1;
        const int INF = int.MaxValue;
        var size = new int[full + 1]; // fewest people covering exactly mask m
        var prev = new int[full + 1]; // mask we came from
        var who = new int[full + 1]; // person added on that step
        Array.Fill(size, INF);
        size[0] = 0;
        // Adding a person never removes skills, so increasing order finishes each mask first.
        for (int m = 0; m <= full; m++)
        {
            if (size[m] == INF) continue;
            for (int i = 0; i < masks.Length; i++)
            {
                int nm = m | masks[i];
                if (nm != m && size[m] + 1 < size[nm])
                {
                    size[nm] = size[m] + 1;
                    prev[nm] = m;
                    who[nm] = i;
                }
            }
        }
        var team = new List<int>();
        for (int m = full; m != 0; m = prev[m]) team.Add(who[m]);
        return team.ToArray();
    }
}
