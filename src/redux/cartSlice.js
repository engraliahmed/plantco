import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: {}, // { [id]: { product, quantity } }
    totalQuantity: 0,
    totalPrice: 0,
};

const recalc = (state) => {
    let qty = 0,
        price = 0;
    for (const id in state.items) {
        const e = state.items[id];
        qty += e.quantity;
        price += e.quantity * e.product.price;
    }
    state.totalQuantity = qty;
    state.totalPrice = Number(price.toFixed(2));
};

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart(state, action) {
            const product = action.payload;
            if (!state.items[product.id]) {
                state.items[product.id] = { product, quantity: 1 };
            } else {
                state.items[product.id].quantity += 1;
            }
            recalc(state);
        },
        increaseQty(state, action) {
            const id = action.payload;
            if (state.items[id]) state.items[id].quantity += 1;
            recalc(state);
        },
        decreaseQty(state, action) {
            const id = action.payload;
            if (!state.items[id]) return;
            state.items[id].quantity -= 1;
            if (state.items[id].quantity <= 0) delete state.items[id];
            recalc(state);
        },
        removeItem(state, action) {
            const id = action.payload;
            if (state.items[id]) delete state.items[id];
            recalc(state);
        },
        clearCart(state) {
            state.items = {};
            state.totalQuantity = 0;
            state.totalPrice = 0;
        },
    },
});

export const { addToCart, increaseQty, decreaseQty, removeItem, clearCart } =
    cartSlice.actions;
export default cartSlice.reducer;
