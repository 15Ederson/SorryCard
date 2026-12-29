import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-landing-page',
  styleUrl: './landing-page.css',
  templateUrl: './landing-page.html',
})
export class LandingPage {
  protected readonly noLeft = signal<number | null>(null);
  protected readonly noTop = signal<number | null>(null);
  private dodgeTimer: ReturnType<typeof setTimeout> | null = null;

  protected scheduleDodge(field: HTMLDivElement): void {
    this.cancelDodge();
    this.dodgeTimer = setTimeout(() => {
      this.dodgeTimer = null;
      this.dodgeNo(field);
    }, 120);
  }

  protected cancelDodge(): void {
    if (this.dodgeTimer !== null) {
      clearTimeout(this.dodgeTimer);
      this.dodgeTimer = null;
    }
  }

  protected dodgeOnClick(field: HTMLDivElement): void {
    this.cancelDodge();
    this.dodgeNo(field);
  }

  protected dodgeNo(field: HTMLDivElement): void {
    const fieldBounds = field.getBoundingClientRect();
    const noButton = field.querySelector('.no-dodge')?.getBoundingClientRect();
    const yesButton = field.querySelector('.yes-button')?.getBoundingClientRect();
    const noButtonWidth = noButton?.width || 116;
    const noButtonHeight = noButton?.height || 50;
    const maxLeft = Math.max(0, fieldBounds.width - noButtonWidth);
    const maxTop = Math.max(0, fieldBounds.height - noButtonHeight);
    const currentLeft = this.noLeft() ?? (noButton?.left ?? fieldBounds.left) - fieldBounds.left;
    const currentTop = this.noTop() ?? (noButton?.top ?? fieldBounds.top) - fieldBounds.top;
    const yesRight = yesButton ? yesButton.right - fieldBounds.left : 0;
    const minLeft = Math.min(maxLeft, yesRight + 16);
    let nextLeft = minLeft + Math.random() * (maxLeft - minLeft);
    let nextTop = Math.random() * maxTop;

    if (Math.hypot(nextLeft - currentLeft, nextTop - currentTop) < 90) {
      const corners = [
        { left: minLeft, top: 0 },
        { left: minLeft, top: maxTop },
        { left: maxLeft, top: 0 },
        { left: maxLeft, top: maxTop },
      ];
      const farthestCorner = corners.reduce((farthest, corner) =>
        Math.hypot(corner.left - currentLeft, corner.top - currentTop) >
        Math.hypot(farthest.left - currentLeft, farthest.top - currentTop)
          ? corner
          : farthest,
      );
      nextLeft = farthestCorner.left;
      nextTop = farthestCorner.top;
    }

    this.noLeft.set(nextLeft);
    this.noTop.set(nextTop);
  }
}
