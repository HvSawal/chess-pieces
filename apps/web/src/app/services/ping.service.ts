import { Injectable } from '@angular/core';
import { httpsCallable } from '@angular/fire/functions';
import { Functions } from '@angular/fire/functions';
import { firstValueFrom, from } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PingService {
  constructor(private fxn: Functions) {}

  ping(payload: any) {
    const callable = httpsCallable(this.fxn, 'ping');
    return firstValueFrom(from(callable(payload)));
  }
}