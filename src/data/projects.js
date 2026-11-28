const projects = [
  {
    title: "DiveShop360",
    category: "SaaS POS & Inventory",
    desc: "Multi-store POS and inventory platform covering billing, stock, orders and payments. Improved query speed by 30%+ with indexing and Redis caching, and moved bulk product imports to RabbitMQ background jobs.",
    tech: ["CakePHP", "MySQL", "Redis", "RabbitMQ"],
  },
  {
    title: "NokomisFunShop",
    category: "Multi-Channel eCommerce",
    desc: "Centralized admin platform built in Laravel, with Core PHP modules, that manages a WooCommerce (WordPress) store alongside 4 marketplaces — Amazon, Walmart, Etsy and Poshmark. Handled all 4 marketplace API integrations to sync products, categories, stock and orders from a single dashboard.",
    tech: ["Laravel", "PHP", "REST API", "WooCommerce", "MySQL"],
  },
  {
    title: "NokomisShoutBox",
    category: "Civic Engagement",
    desc: "Platform designed and built from scratch that connects citizens with City Councillors and the Mayor to share suggestions and raise concerns.",
    tech: ["Laravel", "MySQL", "REST API"],
  },
];

export default projects;
