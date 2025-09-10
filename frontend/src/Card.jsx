// import React from "react";
// import axios from "axios";

// function Card({ data, index, userId, onAddToCart }) {
//   const handleAddToCart = async () => {
//     if (!userId) {
//       alert("Please log in to add items to cart.");
//       return;
//     }
//     try {
//       await axios.post("http://localhost:3000/api/cart/add", {
//         userId,
//         productId: data._id,
//         quantity: 1,
//       });
//       alert("✅ Added to cart!");
//       if (onAddToCart) onAddToCart(data._id); // notify parent if needed
//     } catch (err) {
//       console.error("Error adding to cart:", err);
//       alert("❌ Failed to add item.");
//     }
//   };

//   return (
//     <div className="card shadow-sm m-3" style={{ width: "16rem" }}>
//       <img
//         src={data.image || "https://via.placeholder.com/200"}
//         className="card-img-top"
//         alt={data.name}
//       />
//       <div className="card-body">
//         <h5 className="card-title">{data.name}</h5>
//         <p className="card-text text-muted">{data.category}</p>
//         <p className="card-text">
//           <b>₹ {data.price}</b>
//         </p>
//         <button className="btn btn-primary w-100" onClick={handleAddToCart}>
//           Add to Cart
//         </button>
//       </div>
//     </div>
//   );
// }

// export default Card;
