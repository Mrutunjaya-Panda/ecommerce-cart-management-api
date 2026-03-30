// Please don't change the pre-written code
// Import the necessary modules here
import { addToCart, removeFromCart } from "../model/cart.model.js";
// i) Implement the "addToCartController" and its respective cart model function to manage item addition and updating in the cart based on query parameters.
// The "addToCartController" will use the 'addToCart' function within the cart model to add items to the cart.
// This function should enable adding new items and updating the quantity of existing products.
// The "addToCartController" must perform input validation and JWT token verification before processing the request.
// The data, including product ID and quantity, must be passed through query parameters (e.g., http://localhost:3000/api/cart/?productId=6&quantity=5).
export const addToCartController = (req, res) => {
  // Write your code here
  const {productId, quantity} = req.query;
  if(!productId || !quantity){
    res.status(400).json({success: false, msg: "productId and quantity are required"});
    return;
  }
  const userId = req.userId;
  const modelResp = addToCart(userId, productId, quantity);
  if(modelResp.status) res.json({success: true, cartItem: modelResp.cartItem});
  else res.status(400).json({success: false, msg: modelResp.msg});
};

// ii) Implement the "removeFromCartController". This controller should use the 'removeFromCart' function in the cart model to delete items from the user's cart.
// Ensure that the "removeFromCartController" confirms the existence of the item in the user's cart before proceeding with deletion.
// To delete a cart item, use the item's ID provided in the request parameters (e.g., http://localhost:3000/api/cart/{item_id}).
export const removeFromCartController = (req, res) => {
  // Write your code here
  const userId = req.userId;
  const cartItemId = req.params.itemId;
  if(!cartItemId){
    res.status(400).json({success: false, msg: "cartItemId is required"});
    return;
  }
  const modelResp = removeFromCart(userId, cartItemId);
  if(modelResp.status) res.json({success: true, cartItem: modelResp.cartItem});
  else res.status(400).json({success: false, msg: modelResp.msg});

};
