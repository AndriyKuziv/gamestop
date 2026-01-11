import { Injectable } from '@angular/core';
import { signal, computed } from '@angular/core';
import { Game, CartItem, Order } from '../models/game.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems = signal<CartItem[]>([]);
  private orders = signal<Order[]>([]);
  private nextOrderId = 1;

  cartItems$ = this.cartItems.asReadonly();
  cartTotal = computed(() =>
    this.cartItems().reduce((sum, item) => sum + item.game.price * item.quantity, 0)
  );

  addToCart(game: Game): void {
    const existingItem = this.cartItems().find(item => item.game.id === game.id);
    if (existingItem) {
      const updated = this.cartItems().map(item =>
        item.game.id === game.id ? { ...item, quantity: item.quantity + 1 } : item
      );
      this.cartItems.set(updated);
    } else {
      this.cartItems.set([...this.cartItems(), { game, quantity: 1 }]);
    }
  }

  removeFromCart(gameId: number): void {
    this.cartItems.set(this.cartItems().filter(item => item.game.id !== gameId));
  }

  updateQuantity(gameId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(gameId);
    } else {
      const updated = this.cartItems().map(item =>
        item.game.id === gameId ? { ...item, quantity } : item
      );
      this.cartItems.set(updated);
    }
  }

  clearCart(): void {
    this.cartItems.set([]);
  }

  getCartItems(): CartItem[] {
    return this.cartItems();
  }

  checkout(): Order | null {
    if (this.cartItems().length === 0) return null;

    const order: Order = {
      id: this.nextOrderId++,
      userId: 1,
      games: this.cartItems().map(item => item.game),
      totalPrice: this.cartTotal(),
      date: new Date(),
      status: 'completed'
    };

    this.orders.set([...this.orders(), order]);
    this.clearCart();
    return order;
  }

  getOrders(): Order[] {
    return this.orders();
  }

  getUserLibrary(): Game[] {
    return this.orders().flatMap(order => order.games);
  }
}
