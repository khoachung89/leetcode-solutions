public class Solution
{
    public int MinMutation(string startGene, string endGene, string[] bank)
    {
        if (startGene == endGene) return 0;
        var unseen = new HashSet<string>(bank); // genes we may still step onto
        if (!unseen.Contains(endGene)) return -1;
        var queue = new Queue<string>();
        queue.Enqueue(startGene);
        int steps = 0;
        while (queue.Count > 0)
        {
            steps++;
            for (int size = queue.Count; size > 0; size--)
            {
                var gene = queue.Dequeue().ToCharArray();
                for (int i = 0; i < gene.Length; i++)
                {
                    char orig = gene[i];
                    foreach (char c in "ACGT")
                    {
                        if (c == orig) continue;
                        gene[i] = c;
                        var cand = new string(gene);
                        if (unseen.Contains(cand))
                        {
                            if (cand == endGene) return steps;
                            unseen.Remove(cand);
                            queue.Enqueue(cand);
                        }
                    }
                    gene[i] = orig;
                }
            }
        }
        return -1;
    }
}
