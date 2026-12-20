public class BrowserHistory
{
    // pages[0..last] is the live history; cur is the page on screen.
    private readonly List<string> pages = new();
    private int cur;
    private int last;

    public BrowserHistory(string homepage)
    {
        pages.Add(homepage);
    }

    public void Visit(string url)
    {
        cur++;
        if (cur < pages.Count) pages[cur] = url;
        else pages.Add(url);
        // Everything after the new page is forward history that is now gone.
        last = cur;
    }

    public string Back(int steps)
    {
        cur = Math.Max(0, cur - steps);
        return pages[cur];
    }

    public string Forward(int steps)
    {
        cur = Math.Min(last, cur + steps);
        return pages[cur];
    }
}
