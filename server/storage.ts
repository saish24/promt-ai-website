import { type Product, type InsertProduct, type CartItem, type InsertCartItem, type Review, type InsertReview, type ProductWithReviews, type CartItemWithProduct } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Products
  getProducts(filters?: {
    category?: string;
    search?: string;
    minPrice?: number;
    maxPrice?: number;
    featured?: boolean;
  }): Promise<Product[]>;
  getProduct(id: string): Promise<ProductWithReviews | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  
  // Cart
  getCartItems(sessionId: string): Promise<CartItemWithProduct[]>;
  addToCart(cartItem: InsertCartItem): Promise<CartItem>;
  updateCartItem(id: string, quantity: number): Promise<CartItem | undefined>;
  removeFromCart(id: string): Promise<boolean>;
  clearCart(sessionId: string): Promise<boolean>;
  
  // Reviews
  getProductReviews(productId: string): Promise<Review[]>;
  addReview(review: InsertReview): Promise<Review>;
}

export class MemStorage implements IStorage {
  private products: Map<string, Product>;
  private cartItems: Map<string, CartItem>;
  private reviews: Map<string, Review>;

  constructor() {
    this.products = new Map();
    this.cartItems = new Map();
    this.reviews = new Map();
    this.seedData();
  }

  private seedData() {
    // Seed products with organic supplement data
    const sampleProducts: InsertProduct[] = [
      {
        name: "Vitality Boost",
        description: "Natural energy support with adaptogenic herbs and B-vitamins. Formulated to enhance energy levels and reduce fatigue naturally.",
        price: "32.99",
        category: "Energy & Vitality",
        imageUrl: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        rating: "4.8",
        reviewCount: 127,
        tags: ["Energy", "B-Vitamins", "Adaptogenic"],
        ingredients: ["Rhodiola Rosea", "Ashwagandha", "B-Complex", "Ginseng"],
        benefits: ["Increased Energy", "Reduced Fatigue", "Mental Clarity"],
        directions: "Take 2 capsules daily with meals",
        servingsPerContainer: 30,
        featured: true
      },
      {
        name: "Immunity Shield",
        description: "Powerful immune support with elderberry, zinc, and vitamin C. Strengthen your immune system naturally.",
        price: "28.99",
        category: "Immune Support",
        imageUrl: "https://images.unsplash.com/photo-1584362917165-526a968579e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        rating: "4.9",
        reviewCount: 203,
        tags: ["Immune", "Vitamin C", "Elderberry"],
        ingredients: ["Elderberry Extract", "Zinc", "Vitamin C", "Echinacea"],
        benefits: ["Immune Support", "Antioxidant Protection", "Seasonal Wellness"],
        directions: "Take 1 capsule twice daily",
        servingsPerContainer: 60,
        featured: true
      },
      {
        name: "Digestive Harmony",
        description: "Advanced probiotic blend for optimal digestive health. Support gut health with 50 billion CFUs.",
        price: "45.99",
        category: "Digestive Health",
        imageUrl: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        rating: "4.7",
        reviewCount: 89,
        tags: ["Probiotics", "Digestive", "Gut Health"],
        ingredients: ["Lactobacillus", "Bifidobacterium", "Prebiotic Fiber"],
        benefits: ["Digestive Support", "Gut Health", "Nutrient Absorption"],
        directions: "Take 1 capsule daily on empty stomach",
        servingsPerContainer: 30,
        featured: true
      },
      {
        name: "Omega-3 Pure",
        description: "Wild-caught fish oil for heart and brain health support. Molecularly distilled for purity.",
        price: "39.99",
        category: "Heart Health",
        imageUrl: "https://images.unsplash.com/photo-1559181567-c3190ca9959b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        rating: "4.8",
        reviewCount: 156,
        tags: ["Omega-3", "Heart Health", "Brain Support"],
        ingredients: ["EPA", "DHA", "Wild-Caught Fish Oil"],
        benefits: ["Heart Health", "Brain Function", "Joint Support"],
        directions: "Take 2 softgels daily with meals",
        servingsPerContainer: 30
      },
      {
        name: "Stress Relief",
        description: "Ashwagandha and adaptogens for natural stress management. Promote calm and relaxation.",
        price: "24.99",
        category: "Stress & Mood",
        imageUrl: "https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        rating: "4.6",
        reviewCount: 94,
        tags: ["Stress Relief", "Ashwagandha", "Adaptogenic"],
        ingredients: ["Ashwagandha", "L-Theanine", "Holy Basil"],
        benefits: ["Stress Management", "Relaxation", "Mental Balance"],
        directions: "Take 1 capsule twice daily",
        servingsPerContainer: 60
      },
      {
        name: "Beauty Boost",
        description: "Grass-fed collagen peptides for skin, hair, and nail health. Type I & III collagen.",
        price: "52.99",
        category: "Beauty & Wellness",
        imageUrl: "https://images.unsplash.com/photo-1573461160327-b450ce3d8e7f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        rating: "4.9",
        reviewCount: 178,
        tags: ["Collagen", "Beauty", "Skin Health"],
        ingredients: ["Collagen Peptides", "Vitamin C", "Biotin"],
        benefits: ["Skin Health", "Hair Strength", "Nail Health"],
        directions: "Mix 1 scoop in water or smoothie daily",
        servingsPerContainer: 30
      },
      {
        name: "Sleep Well",
        description: "Natural sleep support with melatonin and calming herbs. Promote restful sleep naturally.",
        price: "19.99",
        category: "Sleep & Recovery",
        imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        rating: "4.7",
        reviewCount: 145,
        tags: ["Sleep", "Melatonin", "Relaxation"],
        ingredients: ["Melatonin", "Valerian Root", "Chamomile"],
        benefits: ["Better Sleep", "Relaxation", "Recovery"],
        directions: "Take 1 capsule 30 minutes before bed",
        servingsPerContainer: 60
      },
      {
        name: "Daily Multi",
        description: "Complete multivitamin complex for overall health support. Essential vitamins and minerals.",
        price: "35.99",
        category: "Daily Essentials",
        imageUrl: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        rating: "4.8",
        reviewCount: 234,
        tags: ["Multivitamin", "Daily Essential", "Complete"],
        ingredients: ["Vitamin A", "Vitamin D", "Vitamin B Complex", "Minerals"],
        benefits: ["Overall Health", "Energy Support", "Immune Function"],
        directions: "Take 2 capsules daily with breakfast",
        servingsPerContainer: 30
      }
    ];

    sampleProducts.forEach(product => {
      const id = randomUUID();
      this.products.set(id, { ...product, id });
    });

    // Seed some sample reviews
    const sampleReviews: InsertReview[] = [
      {
        productId: Array.from(this.products.keys())[0],
        customerName: "Sarah M.",
        rating: 5,
        comment: "I've been using Vitality Boost for three months and feel more energized than I have in years. The natural ingredients make all the difference.",
        verified: true
      },
      {
        productId: Array.from(this.products.keys())[1],
        customerName: "Mike R.",
        rating: 5,
        comment: "The Immunity Shield has kept my family healthy all winter. Great quality products with fast shipping!",
        verified: true
      }
    ];

    sampleReviews.forEach(review => {
      const id = randomUUID();
      this.reviews.set(id, { ...review, id, createdAt: new Date().toISOString() });
    });
  }

  async getProducts(filters?: {
    category?: string;
    search?: string;
    minPrice?: number;
    maxPrice?: number;
    featured?: boolean;
  }): Promise<Product[]> {
    let products = Array.from(this.products.values());
    
    if (filters) {
      if (filters.category) {
        products = products.filter(p => p.category === filters.category);
      }
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        products = products.filter(p => 
          p.name.toLowerCase().includes(searchLower) ||
          p.description.toLowerCase().includes(searchLower) ||
          p.tags?.some(tag => tag.toLowerCase().includes(searchLower))
        );
      }
      if (filters.minPrice) {
        products = products.filter(p => parseFloat(p.price) >= filters.minPrice!);
      }
      if (filters.maxPrice) {
        products = products.filter(p => parseFloat(p.price) <= filters.maxPrice!);
      }
      if (filters.featured !== undefined) {
        products = products.filter(p => p.featured === filters.featured);
      }
    }
    
    return products;
  }

  async getProduct(id: string): Promise<ProductWithReviews | undefined> {
    const product = this.products.get(id);
    if (!product) return undefined;
    
    const reviews = Array.from(this.reviews.values()).filter(r => r.productId === id);
    const averageRating = reviews.length > 0 
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length 
      : parseFloat(product.rating || "0");
    
    return {
      ...product,
      reviews,
      averageRating
    };
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const newProduct: Product = { ...product, id };
    this.products.set(id, newProduct);
    return newProduct;
  }

  async getCartItems(sessionId: string): Promise<CartItemWithProduct[]> {
    const cartItems = Array.from(this.cartItems.values()).filter(item => item.sessionId === sessionId);
    return cartItems.map(item => ({
      ...item,
      product: this.products.get(item.productId)!
    })).filter(item => item.product);
  }

  async addToCart(cartItem: InsertCartItem): Promise<CartItem> {
    // Check if item already exists in cart
    const existingItem = Array.from(this.cartItems.values()).find(
      item => item.productId === cartItem.productId && item.sessionId === cartItem.sessionId
    );
    
    if (existingItem) {
      // Update quantity instead of creating new item
      existingItem.quantity += cartItem.quantity;
      this.cartItems.set(existingItem.id, existingItem);
      return existingItem;
    }
    
    const id = randomUUID();
    const newCartItem: CartItem = { ...cartItem, id };
    this.cartItems.set(id, newCartItem);
    return newCartItem;
  }

  async updateCartItem(id: string, quantity: number): Promise<CartItem | undefined> {
    const item = this.cartItems.get(id);
    if (!item) return undefined;
    
    if (quantity <= 0) {
      this.cartItems.delete(id);
      return undefined;
    }
    
    item.quantity = quantity;
    this.cartItems.set(id, item);
    return item;
  }

  async removeFromCart(id: string): Promise<boolean> {
    return this.cartItems.delete(id);
  }

  async clearCart(sessionId: string): Promise<boolean> {
    const itemsToDelete = Array.from(this.cartItems.entries())
      .filter(([_, item]) => item.sessionId === sessionId);
    
    itemsToDelete.forEach(([id]) => this.cartItems.delete(id));
    return true;
  }

  async getProductReviews(productId: string): Promise<Review[]> {
    return Array.from(this.reviews.values()).filter(r => r.productId === productId);
  }

  async addReview(review: InsertReview): Promise<Review> {
    const id = randomUUID();
    const newReview: Review = { 
      ...review, 
      id, 
      createdAt: new Date().toISOString() 
    };
    this.reviews.set(id, newReview);
    return newReview;
  }
}

export const storage = new MemStorage();
