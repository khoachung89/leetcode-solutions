public class Solution
{
    public int[] CountMentions(int numberOfUsers, IList<IList<string>> events)
    {
        // Sort by time; at equal times status changes (OFFLINE) come before messages.
        var order = events
            .OrderBy(e => int.Parse(e[1]))
            .ThenBy(e => e[0] == "MESSAGE" ? 1 : 0)
            .ToList();
        var mentions = new int[numberOfUsers];
        var onlineAt = new int[numberOfUsers]; // time from which each user is online again
        int allCount = 0;
        foreach (var e in order)
        {
            int t = int.Parse(e[1]);
            string data = e[2];
            if (e[0] == "OFFLINE")
            {
                onlineAt[int.Parse(data)] = t + 60;
            }
            else if (data == "ALL")
            {
                allCount++;
            }
            else if (data == "HERE")
            {
                for (int u = 0; u < numberOfUsers; u++) if (onlineAt[u] <= t) mentions[u]++;
            }
            else
            {
                foreach (var token in data.Split(' ', StringSplitOptions.RemoveEmptyEntries))
                {
                    mentions[int.Parse(token.Substring(2))]++; // repeats count each time
                }
            }
        }
        for (int u = 0; u < numberOfUsers; u++) mentions[u] += allCount;
        return mentions;
    }
}
