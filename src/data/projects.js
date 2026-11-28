const projects = [
  {
    title: "DiveShop360",
    category: "SaaS POS & Inventory",
    desc: "Multi-store POS and inventory platform covering billing, stock, orders and payments. Improved query speed by 30%+ with indexing and Redis caching, and moved bulk product imports to RabbitMQ background jobs.",
    tech: ["CakePHP", "MySQL", "Redis", "RabbitMQ"],
  },
  {
    title: "Marketplace Integration & Payments",
    category: "eCommerce",
    desc: "Core PHP admin panel syncing products, categories and orders across Amazon, Walmart, Etsy and Poshmark, with end-to-end Razorpay payments, webhooks and WooCommerce customization.",
    tech: ["PHP", "Laravel", "Razorpay", "WooCommerce"],
  },
  {
    title: "NokomisShoutBox",
    category: "Civic Engagement",
    desc: "Platform designed and built from scratch that connects citizens with City Councillors and the Mayor to share suggestions and raise concerns.",
    tech: ["Laravel", "MySQL", "REST API"],
  },
];

export default projects;
