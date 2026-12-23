import AppRoutes from "./routes/AppRoutes";
import SplashScreen from "./components/Splash/SplashScreen";
import { useEffect, useState } from "react";
import { Toaster } from "react-hot-toast";
import authStore from "./store/authStore";
import useWishlistStore from "./store/wishlistStore";
import useCartStore from "./store/useCartStore";

function App(){
  const [loading, setLoading] = useState(true);
  
  const hasHydrated = authStore(
    (state) => state.hasHydrated
  );
  
  const restoreSession = authStore(
    (state) => state.restoreSession
  );
  
  const fetchWishlist = useWishlistStore(
    (state) => state.fetchWishlist
  );

  const fetchCart = useCartStore(
    (state) => state.fetchCart
  );

  const token = authStore((state) => state.token);

  // Check the saved session once, when the app starts.
  useEffect(() => {
    if (!hasHydrated) return;

    restoreSession().finally(() => setLoading(false));
  }, [hasHydrated, restoreSession]);

// Load or clear user data whenever someone logs in or out.
  useEffect(() => {
    if (!hasHydrated) return;

    if (token) {
      fetchWishlist();
      fetchCart();
    } else {
      useCartStore.setState({ items: [] });
      useWishlistStore.setState({ buildWishlist: [], inventoryWishlist: [] });
    }
  }, [hasHydrated, token, fetchWishlist, fetchCart]);

  return (
    <>

      {loading && (
        <SplashScreen onFinish={()=>setLoading(false)} />
      )}

      <Toaster position="bottom-right" />

      <AppRoutes />

    </>
  );
}

export default App;