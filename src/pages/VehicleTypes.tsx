import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { useVehicleTypes, useCreateVehicleType, useUpdateVehicleType, useDeleteVehicleType } from "../api/hooks/useVehicleTypes";
import { VehicleType } from "../lib/vehicleApi";
import { Trash2, Edit2, Plus, X } from "lucide-react";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const vehicleTypeSchema = z.object({
    name: z.string().min(1, "Name is required"),
    description: z.string().optional(),
});

type VehicleTypeFormData = z.infer<typeof vehicleTypeSchema>;

const VehicleTypes = () => {
    const { data: vehicleTypes, isLoading, isError, error } = useVehicleTypes();
    const createMutation = useCreateVehicleType();
    const updateMutation = useUpdateVehicleType();
    const deleteMutation = useDeleteVehicleType();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingType, setEditingType] = useState<VehicleType | null>(null);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<VehicleTypeFormData>({
        resolver: zodResolver(vehicleTypeSchema),
        defaultValues: { name: "", description: "" }
    });

    const openCreateModal = () => {
        setEditingType(null);
        reset({ name: "", description: "" });
        setIsModalOpen(true);
    };

    const openEditModal = (type: VehicleType) => {
        setEditingType(type);
        reset({ name: type.name, description: type.description || "" });
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingType(null);
        reset();
    };

    const onSubmit = (data: VehicleTypeFormData) => {
        if (editingType) {
            updateMutation.mutate(
                { id: editingType.id, data },
                {
                    onSuccess: () => {
                        toast.success("Vehicle type updated");
                        closeModal();
                    },
                    onError: () => toast.error("Failed to update"),
                }
            );
        } else {
            createMutation.mutate(data, {
                onSuccess: () => {
                    toast.success("Vehicle type created");
                    closeModal();
                },
                onError: () => toast.error("Failed to create"),
            });
        }
    };

    const handleDelete = (id: number) => {
        if (window.confirm("Are you sure you want to delete this vehicle type?")) {
            deleteMutation.mutate(id, {
                onSuccess: () => toast.success("Vehicle type deleted"),
                onError: () => toast.error("Failed to delete"),
            });
        }
    };

    return (
        <div className="flex flex-col md:flex-row min-h-screen">
            <Sidebar />
            <div className="flex flex-col flex-1 md:ml-72 pt-12">
                <Header title="Vehicle Types" />
                <main className="p-4 pt-6 min-h-screen bg-gray-50">
                    <div className="p-6 rounded-lg shadow-xl/30 mb-6 bg-rose-400">
                        <div className="p-6 rounded-lg shadow mb-6 bg-white flex justify-between items-center">
                            <header className="font-bold text-lg uppercase">Vehicle Types</header>
                            <button
                                onClick={openCreateModal}
                                className="bg-rose-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-rose-700 transition"
                            >
                                <Plus size={18} />
                                Add New Type
                            </button>
                        </div>

                        {isLoading ? (
                            <div className="bg-white p-12 rounded-lg flex justify-center items-center">
                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-rose-500"></div>
                            </div>
                        ) : isError ? (
                            <div className="bg-white p-6 rounded-lg text-center text-red-500">
                                {(error as Error)?.message || "Error loading types"}
                            </div>
                        ) : (
                            <div className="bg-white rounded-lg overflow-hidden shadow">
                                <table className="w-full text-left">
                                    <thead className="bg-pink-100 text-gray-700 font-semibold uppercase text-sm">
                                        <tr>
                                            <th className="p-4">Name</th>
                                            <th className="p-4">Description</th>
                                            <th className="p-4 text-center">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {vehicleTypes && vehicleTypes.length > 0 ? (
                                            vehicleTypes.map((type) => (
                                                <tr key={type.id} className="hover:bg-pink-50 transition">
                                                    <td className="p-4 font-medium text-gray-900">{type.name}</td>
                                                    <td className="p-4 text-gray-600">
                                                        {type.description || <span className="text-gray-400 italic">No description</span>}
                                                    </td>
                                                    <td className="p-4 flex justify-center gap-3">
                                                        <button
                                                            onClick={() => openEditModal(type)}
                                                            className="text-blue-600 hover:text-blue-800 p-1 rounded hover:bg-blue-100 transition"
                                                            title="Edit"
                                                        >
                                                            <Edit2 size={18} />
                                                        </button>
                                                        <button
                                                            onClick={() => handleDelete(type.id)}
                                                            className="text-red-500 hover:text-red-700 p-1 rounded hover:bg-red-100 transition"
                                                            title="Delete"
                                                        >
                                                            <Trash2 size={18} />
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan={3} className="p-8 text-center text-gray-500">
                                                    No vehicle types found. Add one to get started.
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </main>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 m-4 relative animate-fade-in-up">
                        <button
                            onClick={closeModal}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                        >
                            <X size={24} />
                        </button>
                        <h2 className="text-xl font-bold mb-6 text-gray-800">
                            {editingType ? "Edit Vehicle Type" : "Add Vehicle Type"}
                        </h2>
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <div className="mb-4">
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Name</label>
                                <input
                                    type="text"
                                    className={`w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-rose-400 ${errors.name ? "border-red-500 bg-red-50" : "border-gray-300"
                                        }`}
                                    placeholder="e.g. SUV, Sedan"
                                    {...register("name")}
                                />
                                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                            </div>
                            <div className="mb-6">
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
                                <textarea
                                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-rose-400 resize-none"
                                    rows={3}
                                    placeholder="Optional description"
                                    {...register("description")}
                                />
                            </div>
                            <div className="flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={createMutation.isPending || updateMutation.isPending}
                                    className="px-6 py-2 bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition shadow disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {createMutation.isPending || updateMutation.isPending
                                        ? "Saving..."
                                        : editingType
                                            ? "Update"
                                            : "Create"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default VehicleTypes;
