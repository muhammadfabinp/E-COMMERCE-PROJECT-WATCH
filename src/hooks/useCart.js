
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getCart, addToCart,removeFromCart,updateCartQuantity } from "../services/cartService";
import { useSelector } from "react-redux";


export const useCart = () => {
  const user = useSelector((state) => state.auth.user);
  const queryClient = useQueryClient();

const cartQuery = useQuery({
  queryKey: ["cart", user?.id],
  queryFn: async () => {
    const cart = await getCart();

    return cart.filter(
      (item) => String(item.userId) === String(user?.id)
    );
  },
  enabled: !!user?.id,
});



const addCartMutation = useMutation({
  mutationFn: async (newItem) => {
    const cart = await getCart();

    const existingItem = cart.find(
      (item) =>
        item.productId === newItem.productId &&
        String(item.userId) === String(user.id)
    );

    if (existingItem) return;

    return addToCart({
      ...newItem,
      userId: user.id,
    });
  },

  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: ["cart"],
    });
  },
});


 const removeCartMutation = useMutation({
  mutationFn: removeFromCart,

  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: ["cart"],
    });
  },
});


const updateCartMutation = useMutation({
  mutationFn: ({ id, quantity }) =>
    updateCartQuantity(id, quantity),

  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: ["cart"],
    });
  },
});
  return {
    cartQuery,
    addCartMutation,
    removeCartMutation,
    updateCartMutation
  };
};