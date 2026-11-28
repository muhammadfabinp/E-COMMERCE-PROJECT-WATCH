import {useQuery,useMutation,useQueryClient} from "@tanstack/react-query";
import { useSelector } from "react-redux";
import {getWishlist,addToWishlist,removeFromWishlist} from "../services/wishlistService";

export const useWishlist = () => {
  const user = useSelector((state) => state.auth.user);
  const queryClient = useQueryClient();

const wishlistQuery = useQuery({
  queryKey: ["wishlist", user?.id],
  queryFn: async () => {
    const wishlist = await getWishlist();

    return wishlist.filter(
      (item) => String(item.userId) === String(user?.id)
    );
  },
  enabled: !!user?.id,
});

  const addWishlistMutation = useMutation({
   mutationFn: (productId) =>
  addToWishlist({
    productId,
    userId: user.id,
  }),

    
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["wishlist"],
      });
    },
  });

  const removeWishlistMutation = useMutation({
    mutationFn: removeFromWishlist,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["wishlist"],
      });
    },
  });

  return {
    wishlistQuery,
    addWishlistMutation,
    removeWishlistMutation,
  };
};