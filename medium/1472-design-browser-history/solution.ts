export class BrowserHistory {
  // pages[0..last] is the live history; cur is the page on screen.
  private pages: string[];
  private cur = 0;
  private last = 0;

  constructor(homepage: string) {
    this.pages = [homepage];
  }

  visit(url: string): void {
    this.cur += 1;
    this.pages[this.cur] = url;
    // Everything after the new page is forward history that is now gone.
    this.last = this.cur;
  }

  back(steps: number): string {
    this.cur = Math.max(0, this.cur - steps);
    return this.pages[this.cur];
  }

  forward(steps: number): string {
    this.cur = Math.min(this.last, this.cur + steps);
    return this.pages[this.cur];
  }
}
