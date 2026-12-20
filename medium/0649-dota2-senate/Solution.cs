public class Solution
{
    public string PredictPartyVictory(string senate)
    {
        int n = senate.Length;
        var radiant = new Queue<int>(); // turn order of each party
        var dire = new Queue<int>();
        for (int i = 0; i < n; i++)
        {
            if (senate[i] == 'R') radiant.Enqueue(i);
            else dire.Enqueue(i);
        }
        while (radiant.Count > 0 && dire.Count > 0)
        {
            int r = radiant.Dequeue(), d = dire.Dequeue();
            // Whoever acts first bans the other's next senator and votes again next round.
            if (r < d) radiant.Enqueue(r + n);
            else dire.Enqueue(d + n);
        }
        return radiant.Count > 0 ? "Radiant" : "Dire";
    }
}
