public class TopVotedCandidate
{
    private readonly int[] times;
    private readonly int[] leaders; // leader right after each vote

    public TopVotedCandidate(int[] persons, int[] times)
    {
        this.times = times;
        leaders = new int[persons.Length];
        var votes = new Dictionary<int, int>();
        int leader = -1;
        for (int i = 0; i < persons.Length; i++)
        {
            int p = persons[i];
            votes[p] = votes.GetValueOrDefault(p) + 1;
            if (leader == -1 || votes[p] >= votes[leader]) leader = p; // ties go to the latest vote
            leaders[i] = leader;
        }
    }

    public int Q(int t)
    {
        // last vote at or before t
        int lo = 0, hi = times.Length - 1;
        while (lo < hi)
        {
            int mid = (lo + hi + 1) / 2;
            if (times[mid] <= t) lo = mid;
            else hi = mid - 1;
        }
        return leaders[lo];
    }
}
