// Please don't change the pre-written code
// Import the necessary modules here

let cartId = 0;
export class cartModel {
  constructor(userId, productId, quantity) {
    this.id = ++cartId;
    this.userId = userId;
    this.productId = productId;
    this.quantity = Number(quantity);
  }
}
const cartItems = [new cartModel(1, 2, 5), new cartModel(3, 3, 10)];

export const addToCart = (userId, productId, quantity) => {
  // Write your code here
  const existingCartItem = cartItems.find((item) => userId == item.userId && productId == item.productId);
  if(existingCartItem){
    existingCartItem.quantity += Number(quantity);
    return {status: true, cartItem: existingCartItem};
  }
  //if no existing cart item found, create new one
  const newCartItem = new cartModel(userId, productId, quantity);
  cartItems.push(newCartItem);
  return {status: true, cartItem : newCartItem};
};

export const removeFromCart = (userId, cartItemId) => {
  // Write your code here
  const cartItemIndex = cartItems.findIndex((item) => userId == item.userId && item.id == cartItemId);
    if(cartItemIndex < 0) return {status: false, msg: "cart item not found in user's cart"};
    const removedCartItem = cartItems.splice(cartItemIndex, 1);
    //return {status: true, cartItem: removedCartItem[0]};
    //rather than sending the removed cart item, we can send the updated cart items for the user after deletion
    const userCartItems = cartItems.filter((item) => item.userId == userId);
    return {status: true, cartItem: userCartItems};
};
