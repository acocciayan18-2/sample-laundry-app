import React from "react";

function NewOrder() {
  return (
    <div className="container mt-5">
      <h2>New Order</h2>
      <form className="mt-3">
        <div className="mb-3">
          <label className="form-label">Customer Name</label>
          <input type="text" className="form-control" required />
        </div>
        <div className="mb-3">
          <label className="form-label">Service Type</label>
          <select className="form-select">
            <option>Wash</option>
            <option>Dry Clean</option>
            <option>Iron</option>
          </select>
        </div>
        <div className="mb-3">
          <label className="form-label">Quantity (kg)</label>
          <input type="number" className="form-control" required />
        </div>
        <button type="submit" className="btn btn-success">
          Submit Order
        </button>
      </form>
    </div>
  );
}

export default NewOrder;
