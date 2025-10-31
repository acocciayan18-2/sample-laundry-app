// src/pages/Orders.jsx
import React, { useState } from "react";
import "../style/orders.css";
import { useNavigate } from "react-router-dom";
import { Clock, Package, Check, CircleCheck, Phone, MapPin, Banknote, ArrowRight, Plus, Search, List, Archive } from "lucide-react";

const sampleOrders = [
  {
    id: "LO20251005900",
    customer: "Ayan",
    phone: "0946 753 5007",
    address: "Katwiran St. Ibayo Tipas taguig city",
    weight: "8kg",
    services: [{ name: "Regular Wash & Dry", qty: "8kg", rate: "₱25/kg" }],
    status: "In Progress",
    amount: 200,
    paid: false,
    date: "Oct 5, 9:03 AM",
  },
  {
    id: "LO20251005020",
    customer: "Ayan",
    phone: "0946 753 5007",
    address: "Katwiran St. Ibayo Tipas taguig city",
    weight: "12kg",
    services: [{ name: "Regular Wash & Dry", qty: "12kg", rate: "₱25/kg" }],
    status: "Pending",
    amount: 300,
    paid: false,
    date: "Oct 5, 9:01 AM",
  },
  {
    id: "LO20250918156",
    customer: "Ayan",
    phone: "09948415027",
    address: "Block 1 Lot 18 Katwiran St. Ibayo Tipas Taguig City",
    weight: "1kg",
    services: [{ name: "Regular Wash & Dry", qty: "1kg", rate: "₱25/kg" }],
    status: "Picked Up",
    amount: 25,
    paid: false,
    date: "Sep 18, 11:34 AM",
  },
  {
    id: "LO20250101002",
    customer: "Juan Dela Cruz",
    phone: "09281234567",
    address: "456 Bonifacio Avenue, Manila",
    weight: "5kg",
    services: [{ name: "Wash, Dry & Fold", qty: "5kg", rate: "₱35/kg" }],
    status: "Ready for Pickup",
    amount: 175,
    paid: true,
    date: "Sep 3, 4:36 AM",
  },
];

function Orders() {
  const [filter, setFilter] = useState("All Orders");
  const navigate = useNavigate();

  const filters = [
    { name: "All Orders", icon: Archive },
    { name: "Pending", icon: Clock },
    { name: "In Progress", icon: Package },
    { name: "Ready for Pickup", icon: CircleCheck },
    { name: "Picked Up", icon: CircleCheck },
  ];

  const filteredOrders =
    filter === "All Orders"
      ? sampleOrders
      : sampleOrders.filter((o) => o.status === filter);

  // choose correct avatar icon depending on status
  const getStatusIcon = (status) => {
    switch (status) {
      case "Pending":
        return Clock;
      case "In Progress":
        return Package;
      case "Ready":
      case "Ready for Pickup":
        return CircleCheck;
      case "Picked Up":
        return CircleCheck;
      default:
        return Package;
    }
  };

  return (
    <div className="orders-page">
      {/* Page header */}
      <div className="orders-header">
        <div>
          <h2>All Orders</h2>
          <p>Manage and track laundry orders</p>
        </div>

        <button
          className="btn-primary header-btn"
          onClick={() => navigate("/new-order")}
        >
          <Plus size={20} className="mr-2" />
          <span>New Order</span>
        </button>
      </div>

      {/* Search + Filters */}
      <div className="orders-toolbar">
        <div className="search-container">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            placeholder="Search by customer name, phone, or order number..."
            className="search-bar"
          />
        </div>
        <div 
          className="filters"
          onScroll={(e) => {
            const { scrollLeft, scrollWidth, clientWidth } = e.target;
            const isAtEnd = Math.abs(scrollWidth - clientWidth - scrollLeft) < 1;
            if (isAtEnd) {
              e.target.classList.add('scrolled-to-end');
            } else {
              e.target.classList.remove('scrolled-to-end');
            }
          }}
        >
          {filters.map((f) => {
            const IconComponent = f.icon;
            return (
              <button
                key={f.name}
                onClick={() => setFilter(f.name)}
                className={`filter-btn ${filter === f.name ? "active" : ""}`}
              >
                <IconComponent size={16} className="filter-icon" />
                <span>{f.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Orders List */}
      <section className="orders-list">
        {filteredOrders.map((order) => (
          <div key={order.id} className="order-card">
            <div className="order-header">
              {/* Left: avatar + name + status + all info */}
              <div className="order-left">
                <div className="avatar">
                  {React.createElement(getStatusIcon(order.status), { size: 24 })}
                </div>
                <div className="order-left-info">
                  <div className="customer-name-row">
                    <h3>{order.customer}</h3>
                    <span className={`status ${order.status.toLowerCase().replace(/\s+/g, "-")}`}>
                      {order.status}
                    </span>
                  </div>
                  <div className="order-info-list">
                    <div className="order-info-item">
                      <span className="font-medium">Order:</span>
                      <span className="order-id">{order.id}</span>
                    </div>
                    <div className="order-info-item">
                      <Phone size={16} />
                      <span>{order.phone}</span>
                    </div>
                    <div className="order-info-item">
                      <MapPin size={16} />
                      <span className="truncate">{order.address}</span>
                    </div>
                    <div className="order-info-item order-info-last">
                      <span className="font-medium">Weight: {order.weight}</span>
                      <span className="font-medium">Services: {order.services.length}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: amount + payment status + buttons */}
              <div className="order-right">
                <div className="order-right-content">
                  <h4>₱{order.amount.toFixed(2)}</h4>
                  <div className="payment-status-row">
                    <Banknote size={16} className={order.paid ? "paid-icon" : ""} />
                    <span className={order.paid ? "paid" : "unpaid"}>
                      {order.paid ? "Paid" : "Unpaid"}
                    </span>
                  </div>
                  <small>{order.date}</small>
                </div>
                <div className="order-actions">
                  {order.status !== "Picked Up" && (
                    <button className="btn-primary">
                      <ArrowRight size={12} />
                      Next Stage
                    </button>
                  )}
                  <button className="btn-outline">Update Status</button>
                </div>
              </div>
            </div>

            {/* Service Details Section */}
            <div className="order-services">
              <h4>Service Details:</h4>
              <div className="service-box">
                {order.services.map((s, idx) => (
                  <div key={idx} className="service-item">
                    <span className="service-name">{s.name}</span>
                    <span className="service-details">{s.qty} @ {s.rate}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Orders;
