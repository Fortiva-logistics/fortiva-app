export const shipments = [
  {
    tracking: "FTL123456",
    service: "Shipping",
    status: "In Transit",
    location: "London, United Kingdom",
    origin: "New York, USA",
    destination: "Accra, Ghana",
    eta: "June 12, 2026",
    history: [
      "Package Received",
      "Processing Completed",
      "Customs Cleared",
      "Departed Facility",
      "In Transit",
    ],
  },

  {
    tracking: "FTL654321",
    service: "Shipping",
    status: "Delivered",
    location: "Accra, Ghana",
    origin: "London, United Kingdom",
    destination: "Accra, Ghana",
    eta: "Delivered",
    history: [
      "Package Received",
      "Processing Completed",
      "Departed Facility",
      "Out For Delivery",
      "Delivered",
    ],
  },

  {
    tracking: "FTA789101",
    service: "Storage",
    status: "Stored Securely",
    location: "Accra Secure Facility",
    origin: "-",
    destination: "-",
    eta: "-",
    history: [
      "Asset Received",
      "Security Inspection Completed",
      "Stored In Vault",
      "Storage Active",
    ],
  },
];