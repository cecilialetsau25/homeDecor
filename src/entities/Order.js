export const orders = [
  {
    order_number: "ORD-1001",
    customer_email: "cecilia@example.com",
    customer_name: "Cecilia Letsau",
    items: [
      { product_id: "1", product_name: "Modern Sofa", quantity: 2, price: 499.99, image: "/assets/sofa.jpg" },
      { product_id: "2", product_name: "Terracotta Vase", quantity: 1, price: 29.99, image: "/assets/vase.jpg" }
    ],
    subtotal: 1029.97,
    shipping: 50,
    total: 1079.97,
    status: "pending",
    shipping_address: { street: "123 Elm Street", city: "eMalahleni", state: "Mpumalanga", zip: "1035", country: "South Africa" },
    phone: "+27 72 000 0000"
  },
  {
    order_number: "ORD-1002",
    customer_email: "john@example.com",
    customer_name: "John Doe",
    items: [{ product_id: "3", product_name: "Terracotta Lamp", quantity: 1, price: 79.99, image: "/assets/lamp.jpg" }],
    subtotal: 79.99,
    shipping: 20,
    total: 99.99,
    status: "processing",
    shipping_address: { street: "456 Oak Street", city: "eMalahleni", state: "Mpumalanga", zip: "1035", country: "South Africa" },
    phone: "+27 71 000 0000"
  }
];
