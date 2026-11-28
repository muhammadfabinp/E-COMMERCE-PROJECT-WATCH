
import {useMutation,useQuery,useQueryClient} from "@tanstack/react-query";

import { useSelector } from "react-redux";
import { createOrder, getOrders } from "../services/orderService";

export const useOrders = () => {
  const user = useSelector((state) => state.auth.user);
  const queryClient = useQueryClient();

  const orderMutation = useMutation({
    mutationFn: (orderData) =>
      createOrder({
        ...orderData,
        userId: user.id,
      }),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["orders"],
      });
    },
  });

  const ordersQuery = useQuery({
    queryKey: ["orders", user?.id],

    queryFn: async () => {
      const orders = await getOrders();

      return orders.filter(
        (order) => String(order.userId) === String(user?.id)
      );
    },

    enabled: !!user?.id,
  });

  return {
    orderMutation,
    ordersQuery,
  };
};
