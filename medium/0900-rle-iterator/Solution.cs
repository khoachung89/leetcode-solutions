public class RLEIterator
{
    private readonly long[] enc; // pairs (count, value); counts are used up in place
    private int i = 0; // index of the current pair's count

    public RLEIterator(int[] encoding)
    {
        enc = encoding.Select(v => (long)v).ToArray();
    }

    public int Next(int n)
    {
        long need = n;
        while (i < enc.Length)
        {
            if (enc[i] >= need)
            {
                enc[i] -= need; // the n-th element falls inside this run
                return (int)enc[i + 1];
            }
            need -= enc[i]; // skip the whole run
            i += 2;
        }
        return -1;
    }
}
