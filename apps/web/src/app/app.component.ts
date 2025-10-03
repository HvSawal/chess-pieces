import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PingService } from './services/ping.service';
import { NgIf } from '@angular/common';
import { CommonModule } from '@angular/common';
import { getAuth, signInAnonymously } from '@angular/fire/auth';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, NgIf],
  //templateUrl: './app.component.html',
  template: `
    <main style="padding:16px">
      <h1>Queens Game</h1>
      <button (click)="callPing()">Call Ping</button>
      <pre *ngIf="lastResult">Result: {{ lastResult | json }}</pre>
      <pre *ngIf="lastError" style="color:red">Error: {{ lastError | json }}</pre>
    </main>
  `
  //styleUrl: './app.component.scss'
})
// export class AppComponent {
//   title = 'web';
// }

export class AppComponent implements OnInit {
  lastResult: unknown;
  lastError: unknown;

  constructor(private ping: PingService) {}

  async ngOnInit() {
    // sign in first
    await signInAnonymously(getAuth());
    
    // then call your function
    const res = await this.ping.ping({ msg: 'hello from ngOnInit' });
    this.lastResult = res;
  }

  async callPing() {
    try {
      const res = await this.ping.ping({ msg: 'hello from button' });
      console.log('ping result (button)', res);
      this.lastResult = res;
      this.lastError = undefined;
    } catch (e) {
      console.error(e);
      this.lastError = e;
    }
  }
}