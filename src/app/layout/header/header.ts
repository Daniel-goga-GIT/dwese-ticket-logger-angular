import { Component, OnDestroy, OnInit } from '@angular/core';
import { AuthService } from '../../core/services/auth';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-header',
  imports: [RouterLink, CommonModule],
  templateUrl: './header.html',
  styleUrls: ['./header.css'],
})

export class Header implements OnInit, OnDestroy {
  isLoggedIn: boolean = false;
  private subscription: Subscription | null = null;

  constructor(private authService: AuthService) {}
  
  ngOnInit() {
    this.subscription = this.authService.isLoggedIn().subscribe((isLoggedIn) => {
      this.isLoggedIn = isLoggedIn;
    });
  }

  logout() {
    this.authService.logout(); // Llama al método logout del AuthService
  }

  ngOnDestroy() {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }
}