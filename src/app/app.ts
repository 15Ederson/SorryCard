import { isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Component, ElementRef, inject, PLATFORM_ID, signal, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements AfterViewInit {
  @ViewChild('audioPlayer') private audioPlayer!: ElementRef<HTMLAudioElement>;
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  protected readonly soundEnabled = signal(false);
  protected readonly soundError = signal('');

  ngAfterViewInit(): void {
    if (this.isBrowser) {
      void this.startSound();
    }
  }

  protected async toggleSound(): Promise<void> {
    const audio = this.audioPlayer.nativeElement;

    if (this.soundEnabled()) {
      audio.pause();
      audio.currentTime = 0;
      this.soundEnabled.set(false);
      this.soundError.set('');
      return;
    }

    await this.startSound();
  }

  private async startSound(): Promise<void> {
    try {
      await this.audioPlayer.nativeElement.play();
      this.soundEnabled.set(true);
      this.soundError.set('');
    } catch {
      this.soundEnabled.set(false);
      this.soundError.set('Autoplay was blocked. Tap “Sound off” to start the music.');
    }
  }
}
