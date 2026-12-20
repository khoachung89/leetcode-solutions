public class LUPrefix
{
    private readonly bool[] uploaded;
    private int prefix;

    public LUPrefix(int n)
    {
        uploaded = new bool[n + 2]; // index 0 unused, n + 1 is a sentinel
    }

    public void Upload(int video)
    {
        uploaded[video] = true;
        while (uploaded[prefix + 1]) prefix++;
    }

    public int Longest()
    {
        return prefix;
    }
}
