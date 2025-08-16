import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { LoginComponent } from '../../Activity_module/login/login.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-thanks',
  templateUrl: './thanks.component.html',
  styleUrls: ['./thanks.component.css']
})
export class ThanksComponent {
  isLoggedIn = false;

  constructor(private dialog: MatDialog, private router: Router) {}

  openLoginDialog() {
    this.dialog.open(LoginComponent, {
      width: '400px'
    });
  }
}
