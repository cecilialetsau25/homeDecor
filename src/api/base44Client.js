import { products } from "../entities/Product";
import { orders } from "../entities/Order";
import { reviews } from "../entities/Review";

export const base44 = {
  // ✅ MATCH SDK STYLE (Capital + lowercase both supported)

  Product: {
    async list() {
      return new Promise(resolve =>
        setTimeout(() => resolve(products), 200)
      );
    },
    async get(id) {
      return new Promise(resolve =>
        setTimeout(() => resolve(products.find(p => p.id === id)), 200)
      );
    }
  },

  Order: {
    async list() {
      return new Promise(resolve =>
        setTimeout(() => resolve(orders), 200)
      );
    },

    async get(id) {
      return new Promise(resolve =>
        setTimeout(() => resolve(orders.find(o => o.order_number === id)), 200)
      );
    },

    // ✅ ADD create (important for checkout)
    async create(orderData) {
      return new Promise(resolve => {
        setTimeout(() => {
          const newOrder = {
            order_number: Date.now(),
            ...orderData
          };

          orders.push(newOrder);

          resolve({
            Order: newOrder   // 👈 matches what your checkout expects
          });
        }, 200);
      });
    }
  },

  Review: {
    async list(product_id) {
      return new Promise(resolve =>
        setTimeout(() => resolve(reviews.filter(r => r.product_id === product_id)), 200)
      );
    }
  },

  // ✅ keep lowercase too (optional safety)
  products: {
    list() { return this.Product.list(); },
    get(id) { return this.Product.get(id); }
  },

  orders: {
    list() { return this.Order.list(); },
    get(id) { return this.Order.get(id); },
    create(data) { return this.Order.create(data); }
  },

  reviews: {
    list(id) { return this.Review.list(id); }
  },

  auth: {
    async me() {
      return { name: "Cecilia Letsau", email: "cecilia@example.com" };
    },
    logout() {
      console.log("Logged out (mock)");
    },
    redirectToLogin() {
      console.log("Redirecting to login (mock)");
    }
  }
};
