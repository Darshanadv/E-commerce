import { create } from "zustand";
import axios from "axios";

const safeParse = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
};

const getSessionUserId = (currentUserData) =>
  currentUserData?.email || localStorage.getItem("Email") || null;

const useEcomStore = create((set, get) => ({
  data: [],
  loading: false,
  error: null,

  productData: [],
  watchlist: [],
  cart: [],
  myOrder: [],
  currentUserData: {},

  fetchData: async () => {
    set({ loading: true, error: null });

    try {
      const response = await axios.get("https://fakestoreapi.com/users");
      set({ data: response.data, loading: false });
      return response.data;
    } catch (error) {
      set({ error: error.message, loading: false });
      return null;
    }
  },

  fetchproductData: async () => {
    set({ loading: true, error: null });

    try {
      const productResponse = await axios.get(
        "https://fakestoreapi.com/products"
      );
      set({ productData: productResponse.data, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  loadSession: () => {
    const storedWatchlist = safeParse("watchlist", []);
    let storedCart = safeParse("cart", []);
    const storeCurrentUserData = safeParse("currentUserData", {});
    const getMyOrder = safeParse("myOrder", []);

    let watchlist = Array.isArray(storedWatchlist) ? storedWatchlist : [];
    let cart = Array.isArray(storedCart) ? storedCart : [];

    // One-time migration: old builds stored cart lines inside "watchlist"
    if (cart.length === 0 && watchlist.some((item) => item?.quantity != null)) {
      cart = watchlist.filter((item) => item?.quantity != null);
      watchlist = watchlist.filter((item) => item?.quantity == null);
      localStorage.setItem("cart", JSON.stringify(cart));
      localStorage.setItem("watchlist", JSON.stringify(watchlist));
    }

    set({
      watchlist,
      cart,
      currentUserData:
        storeCurrentUserData && !Array.isArray(storeCurrentUserData)
          ? storeCurrentUserData
          : {},
      myOrder: Array.isArray(getMyOrder) ? getMyOrder : [],
    });
  },

  // Backwards-compatible alias used by existing components
  loadWatchlist: () => {
    get().loadSession();
  },

  addToWatchlist: (product, userId) =>
    set((state) => {
      const ownerId = userId || getSessionUserId(state.currentUserData);
      if (!ownerId || !product?.id) return state;

      const alreadyExists = state.watchlist.some(
        (item) => item.id === product.id && item.userId === ownerId
      );
      if (alreadyExists) return state;

      const updatedWatchlist = [
        ...state.watchlist,
        { ...product, userId: ownerId },
      ];
      localStorage.setItem("watchlist", JSON.stringify(updatedWatchlist));
      return { watchlist: updatedWatchlist };
    }),

  removeFromWatchlist: (productId, userId) =>
    set((state) => {
      const ownerId = userId || getSessionUserId(state.currentUserData);
      const updatedWatchlist = state.watchlist.filter((item) => {
        if (item.id !== productId) return true;
        if (!ownerId) return false;
        return item.userId !== ownerId;
      });
      localStorage.setItem("watchlist", JSON.stringify(updatedWatchlist));
      return { watchlist: updatedWatchlist };
    }),

  addToCart: (product, userId, quantity = 1, orderingtime) =>
    set((state) => {
      const ownerId = userId || getSessionUserId(state.currentUserData);
      if (!ownerId || !product?.id) return state;

      const qty = Number(quantity) > 0 ? Number(quantity) : 1;
      const existingIndex = state.cart.findIndex(
        (item) => item.id === product.id && item.userId === ownerId
      );

      let updatedCart;
      if (existingIndex >= 0) {
        updatedCart = state.cart.map((item, index) =>
          index === existingIndex
            ? {
                ...item,
                quantity: (Number(item.quantity) || 0) + qty,
                orderingtime: orderingtime || item.orderingtime,
              }
            : item
        );
      } else {
        updatedCart = [
          ...state.cart,
          {
            ...product,
            userId: ownerId,
            quantity: qty,
            orderingtime,
          },
        ];
      }

      localStorage.setItem("cart", JSON.stringify(updatedCart));
      return { cart: updatedCart };
    }),

  removeFromCart: (productId, userId) =>
    set((state) => {
      const ownerId = userId || getSessionUserId(state.currentUserData);
      const updatedCart = state.cart.filter((item) => {
        if (item.id !== productId) return true;
        if (!ownerId) return false;
        return item.userId !== ownerId;
      });
      localStorage.setItem("cart", JSON.stringify(updatedCart));
      return { cart: updatedCart };
    }),

  clearUserCart: (userId) =>
    set((state) => {
      const ownerId = userId || getSessionUserId(state.currentUserData);
      const updatedCart = state.cart.filter((item) => item.userId !== ownerId);
      localStorage.setItem("cart", JSON.stringify(updatedCart));
      return { cart: updatedCart };
    }),

  // Backwards-compatible alias
  removeAllFromWashList: (userId) => {
    get().clearUserCart(userId);
  },

  addToMyOrder: (newData) =>
    set((state) => {
      const updatedOrder = [...state.myOrder, newData];
      localStorage.setItem("myOrder", JSON.stringify(updatedOrder));
      return { myOrder: updatedOrder };
    }),

  getCurrentUserData: (data) => {
    localStorage.setItem("currentUserData", JSON.stringify(data));
    set({ currentUserData: data || {} });
  },

  logout: () => {
    localStorage.removeItem("Email");
    localStorage.removeItem("Password");
    localStorage.removeItem("currentUserData");
    localStorage.removeItem("Clicked Item");
    set({ currentUserData: {} });
  },
}));

export default useEcomStore;
