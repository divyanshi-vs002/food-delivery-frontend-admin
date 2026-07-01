import React, { useEffect, useState } from "react";
import axios from "axios";
import "./List.css";
import { toast } from "react-toastify";

const List = ({ url }) => {
  // 👇 Check 1
  console.log("URL:", url);

  const [list, setList] = useState([]);

  const fetchList = async () => {
    try {
      const response = await axios.get(`${url}/api/food/list`);

      // 👇 Check 2
      console.log("API Response:", response.data);

      if (response.data.success) {
        setList(response.data.data);

        // 👇 Check 3
        console.log("Food List:", response.data.data);
      } else {
        toast.error("Error fetching food items");
      }
    } catch (error) {
      console.log("Error:", error);
      toast.error("Server Error");
    }
  };

  const removeFood = async (foodId) => {
    try {
      const response = await axios.post(`${url}/api/food/remove`, {
        id: foodId,
      });

      if (response.data.success) {
        toast.success(response.data.message);
        fetchList();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Error Removing Item");
    }
  };

  useEffect(() => {
    fetchList();
  }, [url]);

  return (
    <div className="list add flex-col">
      <p>All Food List</p>

      <div className="list-table">
        <div className="list-table-format title">
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b>Action</b>
        </div>

        {list.map((item) => {
          // 👇 Check 4
          console.log("Image URL:", `${url}/images/${item.image}`);

          return (
            <div key={item._id} className="list-table-format">
              <img
                src={`${url}/images/${item.image}`}
                alt={item.name}
              />

              <p>{item.name}</p>
              <p>{item.category}</p>
              <p>${item.price}</p>

              <p
                className="cursor"
                onClick={() => removeFood(item._id)}
              >
                ✖
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default List;