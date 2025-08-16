import { Component } from '@angular/core';
import { MatDialogRef, MatDialog } from '@angular/material/dialog';
import { LoginComponent } from '../../Activity_module/login/login.component';

@Component({
  selector: 'app-registration-success-dialog',
  templateUrl: './registration-success-dialog.component.html',
})
export class RegistrationSuccessDialogComponent {
  constructor(
    private dialogRef: MatDialogRef<RegistrationSuccessDialogComponent>,
    private dialog: MatDialog
  ) {}

  closeDialogAndOpenLogin() {
    this.dialogRef.close(); // close success dialog
    this.dialog.open(LoginComponent, {
      width: '400px',
      disableClose: false,
    });
  }
}
