import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSnackBarModule
  ],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css'
})
export class ProductFormComponent implements OnInit {
  form: FormGroup;
  isEdit = false;
  productId: number | null = null;
  userId!: number;

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      price: [null, [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    this.userId = Number(this.route.snapshot.params['id']);
    this.productId = this.route.snapshot.params['productId'] ?? null;
    this.isEdit = !!this.productId;

    if (this.isEdit && this.productId) {
      this.productService.getById(this.productId).subscribe({
        next: (product) => this.form.patchValue(product),
        error: () => this.snackBar.open('Failed to load product', 'Close', { duration: 3000 })
      });
    }
  }

  submit(): void {
    if (this.form.invalid) return;

    const dto = { ...this.form.value, userId: this.userId };

    if (this.isEdit && this.productId) {
      this.productService.update(this.productId, dto).subscribe({
        next: () => {
          this.snackBar.open('Product updated', 'Close', { duration: 3000 });
          this.router.navigate([`/users/${this.userId}/products`]);
        },
        error: () => this.snackBar.open('Failed to update product', 'Close', { duration: 3000 })
      });
    } else {
      this.productService.create(dto).subscribe({
        next: () => {
          this.snackBar.open('Product created', 'Close', { duration: 3000 });
          this.router.navigate([`/users/${this.userId}/products`]);
        },
        error: () => this.snackBar.open('Failed to create product', 'Close', { duration: 3000 })
      });
    }
  }

  cancel(): void {
    this.router.navigate([`/users/${this.userId}/products`]);
  }
}