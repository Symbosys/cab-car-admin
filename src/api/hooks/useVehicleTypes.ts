import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { 
  getVehicleTypes, 
  createVehicleType, 
  updateVehicleType, 
  deleteVehicleType 
} from "../../lib/vehicleApi";


export const useVehicleTypes = () => {
  return useQuery({
    queryKey: ["vehicleTypes"],
    queryFn: getVehicleTypes,
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
};

export const useCreateVehicleType = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createVehicleType,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vehicleTypes"] });
    },
  });
};

export const useUpdateVehicleType = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: { name: string; description?: string } }) => 
      updateVehicleType(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vehicleTypes"] });
    },
  });
};

export const useDeleteVehicleType = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteVehicleType,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["vehicleTypes"] });
    },
  });
};
