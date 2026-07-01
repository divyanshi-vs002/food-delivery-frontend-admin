import React, { useEffect, useState } from "react";
import "./Order.css";
import axios from "axios";
import { toast } from "react-toastify";
import { assets } from "../../assets/assets";

const Orders = ({ url }) => {
  const [orders, setOrders] = useState([]);

  const fetchAllOrders = async () => {
    try {
      const response = await axios.get(`${url}/api/order/list`);

      if (response.data.success) {
        setOrders(response.data.data);
      } else {
        toast.error("Failed to fetch orders");
      }
    } catch (error) {
      console.log(error);
      toast.error("Server Error");
    }
  };

  const statusHandler = async (event, orderId) => {
    try {
      const response = await axios.post(`${url}/api/order/status`, {
        orderId,
        status: event.target.value,
      });

      if (response.data.success) {
        fetchAllOrders();
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, []);

  return (
    <div className="orders">
      <h2>Orders Management</h2>

      {orders.map((order) => (
        <div key={order._id} className="order-card">
          <img src={assets.parcel_icon} alt="" />

          <div className="order-details">
            <p>
              <b>Items:</b>{" "}
              {order.items
                .map((item) => `${item.name} x ${item.quantity}`)
                .join(", ")}
            </p>

            <p>
              <b>Customer:</b>{" "}
              {order.address.firstName} {order.address.lastName}
            </p>

            <p>
              <b>Address:</b>{" "}
              {order.address.street}, {order.address.city},{" "}
              {order.address.state}, {order.address.country}
            </p>

            <p>
              <b>Phone:</b> {order.address.phone}
            </p>

            <p>
              <b>Total:</b> ${order.amount}
            </p>
          </div>

          <select
            value={order.status}
            onChange={(event) =>
              statusHandler(event, order._id)}
              value={order.status}
            
          >
            <option value="Food Processing">
              Food Processing
            </option>
            <option value="Out for Delivery">
              Out for Delivery
            </option>
            <option value="Delivered">
              Delivered
            </option>
          </select>
        </div>
      ))}
    </div>
  );
};

export default Orders;