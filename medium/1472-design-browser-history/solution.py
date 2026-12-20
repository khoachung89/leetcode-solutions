class BrowserHistory:
    def __init__(self, homepage: str):
        # pages[0..last] is the live history; cur is the page on screen.
        self.pages = [homepage]
        self.cur = 0
        self.last = 0

    def visit(self, url: str) -> None:
        self.cur += 1
        if self.cur < len(self.pages):
            self.pages[self.cur] = url
        else:
            self.pages.append(url)
        # Everything after the new page is forward history that is now gone.
        self.last = self.cur

    def back(self, steps: int) -> str:
        self.cur = max(0, self.cur - steps)
        return self.pages[self.cur]

    def forward(self, steps: int) -> str:
        self.cur = min(self.last, self.cur + steps)
        return self.pages[self.cur]
