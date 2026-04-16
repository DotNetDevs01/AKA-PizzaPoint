import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Cart } from '../../core/models/cart.models';
import { CartService } from '../../core/services/cart.service';

@Component({
  selector: 'app-cart',
  imports: [CommonModule, FormsModule, CurrencyPipe],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent implements OnInit {
  private readonly cartService = inject(CartService);

  readonly cart = signal<Cart | null>(null);
  readonly loading = signal(false);
  readonly message = signal('');

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart(): void {
    this.loading.set(true);
    this.cartService.getCart().subscribe({
      next: (data) => this.cart.set(data),
      error: (error) => this.message.set(error?.error?.message ?? 'Could not load cart.'),
      complete: () => this.loading.set(false)
    });
  }

  updateQuantity(itemId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeItem(itemId);
      return;
    }

    this.cartService.updateItem(itemId, quantity).subscribe({
      next: (data) => {
        this.cart.set(data);
        this.message.set('Cart updated.');
      },
      error: (error) => this.message.set(error?.error?.message ?? 'Unable to update cart.')
    });
  }

  removeItem(itemId: number): void {
    this.cartService.removeItem(itemId).subscribe({
      next: (data) => {
        this.cart.set(data);
        this.message.set('Item removed.');
      },
      error: (error) => this.message.set(error?.error?.message ?? 'Unable to remove item.')
    });
  }

  checkout(): void {
    this.cartService.checkout().subscribe({
      next: (order) => {
        this.message.set(`Order #${order.id} placed successfully.`);
        this.loadCart();
      },
      error: (error) => this.message.set(error?.error?.message ?? 'Checkout failed.')
    });
  }
}
