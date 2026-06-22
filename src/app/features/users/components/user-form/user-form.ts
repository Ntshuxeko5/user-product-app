import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSnackBarModule
  ],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css'
})
export class UserFormComponent implements OnInit {
  form: FormGroup;
  isEdit = false;
  userId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private userService: UserService,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  ngOnInit(): void {
    this.userId = this.route.snapshot.params['id'] ?? null;
    this.isEdit = !!this.userId;

    if (this.isEdit && this.userId) {
      this.userService.getById(this.userId).subscribe({
        next: (user) => this.form.patchValue(user),
        error: () => this.snackBar.open('Failed to load user', 'Close', { duration: 3000 })
      });
    }
  }

submit(): void {
  if (this.form.invalid) return;

  const dto = this.form.value;

  if (this.isEdit && this.userId) {
    this.userService.update(this.userId, dto).subscribe({
      next: () => {
        this.snackBar.open('User updated', 'Close', { duration: 3000 });
        this.router.navigate(['/users']);
      },
      error: (err) => this.handleError(err, 'update')
    });
  } else {
    this.userService.create(dto).subscribe({
      next: () => {
        this.snackBar.open('User created', 'Close', { duration: 3000 });
        this.router.navigate(['/users']);
      },
      error: (err) => this.handleError(err, 'create')
    });
  }
}

private handleError(err: any, action: string): void {
  if (err.status === 409) {
    this.snackBar.open(err.error?.message || 'This email is already in use.', 'Close', { duration: 4000 });
  } else if (err.status === 400) {
    this.snackBar.open('Please check the form for errors.', 'Close', { duration: 3000 });
  } else {
    this.snackBar.open(`Failed to ${action} user.`, 'Close', { duration: 3000 });
  }
}

  cancel(): void {
    this.router.navigate(['/users']);
  }
}