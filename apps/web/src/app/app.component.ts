import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NgIf } from '@angular/common';
import { CommonModule } from '@angular/common';
import { getAuth, signInAnonymously } from '@angular/fire/auth';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, NgIf],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
// export class AppComponent {
//  
// }

export class AppComponent implements OnInit {
  title = 'Queens Game';
  lastResult: unknown;
  lastError: unknown;

  async ngOnInit() {
    // sign in first
    await signInAnonymously(getAuth());
  }

}