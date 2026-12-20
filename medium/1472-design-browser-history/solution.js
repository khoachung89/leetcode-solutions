class BrowserHistory {
  constructor(homepage) {
    // pages[0..last] is the live history; cur is the page on screen.
    this.pages = [homepage];
    this.cur = 0;
    this.last = 0;
  }

  visit(url) {
    this.cur += 1;
    this.pages[this.cur] = url;
    // Everything after the new page is forward history that is now gone.
    this.last = this.cur;
  }

  back(steps) {
    this.cur = Math.max(0, this.cur - steps);
    return this.pages[this.cur];
  }

  forward(steps) {
    this.cur = Math.min(this.last, this.cur + steps);
    return this.pages[this.cur];
  }
}

module.exports = { BrowserHistory };
