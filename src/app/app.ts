import { Component, signal, computed } from '@angular/core';

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-shop');

  products: Product[] = [
    {
      id: 1,
      title: 'Product 1',
      price: 10.99,
      description: 'Description for Product 1',
      category: 'Category 1',
      image: 'image1.jpg'
    },
    {
      id: 2,
      title: 'Product 2',
      price: 19.99,
      description: 'Description for Product 2',
      category: 'Category 2',
      image: 'image2.jpg'
    }
  ];

  cart = signal<Product[]>([]);

  cartTotal = computed(() =>
    this.cart().reduce((total, product) => total + product.price, 0)
  );

  addToCart(product: Product): void {
    this.cart.update((currentCart) => [...currentCart, product]);
  }
}