import { Component } from '@angular/core';
import { Product } from '../models/products.interface';

@Component({
  selector: 'app-products',
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class ProductsComponent {

  products: Product[] = [
    {
      id: 1,
      name: "Laptop Pro",
      category: "Electronics",
      price: 1200,
      stock: 15,
      status: "Available",
      description: "High performance laptop for professionals.",
      brand: "TechBrand",
      rating: 4.8,
      releaseDate: "2024-02-10"
    },
    {
      id: 2,
      name: "Wireless Mouse",
      category: "Accessories",
      price: 25,
      stock: 50,
      status: "Available",
      description: "Ergonomic wireless mouse.",
      brand: "ClickTech",
      rating: 4.5,
      releaseDate: "2023-05-01"
    },
    {
      id: 3,
      name: "Gaming Keyboard",
      category: "Accessories",
      price: 80,
      stock: 0,
      status: "Out of Stock",
      description: "RGB mechanical gaming keyboard.",
      brand: "GameCore",
      rating: 4.7,
      releaseDate: "2023-07-12"
    },
    {
      id: 4,
      name: "Smartphone X",
      category: "Electronics",
      price: 900,
      stock: 20,
      status: "Available",
      description: "Latest smartphone with advanced camera.",
      brand: "PhoneMax",
      rating: 4.6,
      releaseDate: "2024-01-01"
    },
    {
      id: 5,
      name: "Bluetooth Speaker",
      category: "Audio",
      price: 60,
      stock: 5,
      status: "Limited",
      description: "Portable speaker with powerful bass.",
      brand: "SoundWave",
      rating: 4.4,
      releaseDate: "2023-08-15"
    },
    {
      id: 6,
      name: "External SSD",
      category: "Storage",
      price: 150,
      stock: 10,
      status: "Available",
      description: "Fast external SSD storage.",
      brand: "DataFast",
      rating: 4.5,
      releaseDate: "2023-11-10"
    },
    {
      id: 7,
      name: "Gaming Headset",
      category: "Audio",
      price: 95,
      stock: 8,
      status: "Limited",
      description: "Surround sound gaming headset.",
      brand: "GameCore",
      rating: 4.6,
      releaseDate: "2023-10-05"
    },
    {
      id: 8,
      name: "4K Monitor",
      category: "Electronics",
      price: 350,
      stock: 12,
      status: "Available",
      description: "Ultra HD monitor for professionals.",
      brand: "ViewTech",
      rating: 4.7,
      releaseDate: "2024-02-01"
    },
    {
      id: 9,
      name: "USB-C Hub",
      category: "Accessories",
      price: 45,
      stock: 30,
      status: "Available",
      description: "Multiport USB-C hub adapter.",
      brand: "ConnectPlus",
      rating: 4.3,
      releaseDate: "2023-06-20"
    },
    {
      id: 10,
      name: "Webcam HD",
      category: "Accessories",
      price: 70,
      stock: 3,
      status: "Limited",
      description: "HD webcam for video conferencing.",
      brand: "VisionCam",
      rating: 4.2,
      releaseDate: "2023-09-30"
    }
  ];

  selectedProduct: Product | null = null;
  showModal: boolean = false;

  viewProductDetails(product: Product) {
    this.selectedProduct = product;
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }
}
