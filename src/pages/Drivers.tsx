import { useNavigate } from "react-router-dom";
import { useState, ChangeEvent, useEffect, useRef } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { Search, User, Eye, Briefcase, XCircle, Plus, X, Upload, CheckCircle2 } from "lucide-react";
import { useDrivers, useCreateDriver } from "../api/hooks/useDriver";
import { toast } from "react-toastify";

const Drivers = () => {
    const navigate = useNavigate();
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [searchTerm, setSearchTerm] = useState<string>("");
    const [debouncedSearch, setDebouncedSearch] = useState<string>("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const itemsPerPage = 8;

    // Create Driver Form State
    const [formData, setFormData] = useState({
        name: "",
        licenseNumber: "",
        experienceYears: "",
        location: "",
        available: "true",
        isActive: "true",
    });
    const [selectedImage, setSelectedImage] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const createDriverMutation = useCreateDriver();

    // Debounce logic
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedSearch(searchTerm);
            setCurrentPage(1);
        }, 500);

        return () => clearTimeout(handler);
    }, [searchTerm]);

    const { data, isLoading, error } = useDrivers({
        page: currentPage,
        limit: itemsPerPage,
        search: debouncedSearch,
    });

    const drivers = data?.drivers || [];
    const totalPages = data?.totalPages || 1;

    const handleSearch = (e: ChangeEvent<HTMLInputElement>) => {
        setSearchTerm(e.target.value);
    };

    const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setSelectedImage(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const data = new FormData();
        Object.entries(formData).forEach(([key, value]) => {
            data.append(key, value);
        });
        if (selectedImage) {
            data.append("image", selectedImage);
        }

        try {
            await createDriverMutation.mutateAsync(data);
            toast.success("Driver created successfully!");
            setIsModalOpen(false);
            resetForm();
        } catch (err: any) {
            toast.error(err.response?.data?.message || "Failed to create driver");
        }
    };

    const resetForm = () => {
        setFormData({
            name: "",
            licenseNumber: "",
            experienceYears: "",
            location: "",
            available: "true",
            isActive: "true",
        });
        setSelectedImage(null);
        setImagePreview(null);
    };

    return (
        <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
            <Sidebar />
            <div className="flex flex-col flex-1 md:ml-64 pt-16">
                <Header title="Driver Management" />

                <main className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                        <div>
                            <h2 className="text-2xl font-black text-gray-900 tracking-tight">Fleet Drivers</h2>
                            <p className="text-sm text-gray-500 font-medium">Manage and monitor your professional drivers</p>
                        </div>
                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="inline-flex items-center gap-2 px-6 py-3 bg-rose-500 text-white rounded-2xl font-bold shadow-lg shadow-rose-200 hover:bg-rose-600 transition-all hover:scale-105 active:scale-95"
                        >
                            <Plus className="w-5 h-5" />
                            Add Driver
                        </button>
                    </div>

                    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="p-6 border-b border-gray-100 bg-gray-50/30">
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search name, license or location..."
                                    className="pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-rose-500/10 focus:border-rose-500 transition-all w-full md:w-96 text-sm font-medium"
                                    value={searchTerm}
                                    onChange={handleSearch}
                                />
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="bg-gray-50/50 text-[10px] font-black uppercase tracking-widest text-gray-400">
                                        <th className="px-6 py-5">Driver Profile</th>
                                        <th className="px-6 py-5">License Identity</th>
                                        <th className="px-6 py-5">Experience</th>
                                        <th className="px-6 py-5">Status</th>
                                        <th className="px-6 py-5 text-center">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {isLoading ? (
                                        <tr>
                                            <td colSpan={5} className="px-6 py-20 text-center">
                                                <div className="flex flex-col items-center gap-3">
                                                    <div className="w-12 h-12 border-4 border-rose-500 border-t-transparent rounded-full animate-spin"></div>
                                                    <p className="text-gray-500 font-black uppercase tracking-widest text-xs">Syncing Fleet...</p>
                                                </div>
                                            </td>
                                        </tr>
                                    ) : error ? (
                                        <tr>
                                            <td colSpan={5} className="px-6 py-10 text-center text-rose-500 font-bold">
                                                Failed to load driver data. Please refresh.
                                            </td>
                                        </tr>
                                    ) : drivers.length > 0 ? (
                                        drivers.map((driver) => (
                                            <tr key={driver.id} className="hover:bg-gray-50/50 transition-colors group">
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-4">
                                                        <div className="w-14 h-14 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-500 text-xl font-bold border border-rose-100 shadow-sm shrink-0 overflow-hidden ring-4 ring-transparent group-hover:ring-rose-50 transition-all">
                                                            {driver.image?.url ? (
                                                                <img src={driver.image.url} alt={driver.name} className="w-full h-full object-cover" />
                                                            ) : (
                                                                <User className="w-7 h-7" />
                                                            )}
                                                        </div>
                                                        <div className="flex flex-col">
                                                            <span className="font-black text-gray-900 group-hover:text-rose-600 transition-colors uppercase tracking-tight">
                                                                {driver.name}
                                                            </span>
                                                            <span className="text-[10px] text-gray-400 font-black uppercase tracking-tighter">DRIVER ID: 00{driver.id}</span>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex flex-col gap-1.5">
                                                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Document No.</span>
                                                        <div className="text-xs font-mono font-bold text-rose-600 bg-rose-50 px-3 py-1 rounded-xl border border-rose-100 w-fit uppercase shadow-sm">
                                                            {driver.licenseNumber}
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center border border-gray-100">
                                                            <Briefcase className="w-5 h-5 text-gray-400" />
                                                        </div>
                                                        <div className="flex flex-col">
                                                            <span className="font-black text-gray-700 text-lg leading-none">{driver.experienceYears}y</span>
                                                            <span className="text-[10px] text-gray-400 font-bold uppercase">Expertise</span>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex flex-col gap-2">
                                                        <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${driver.available
                                                            ? "bg-emerald-50 text-emerald-600 border-emerald-100"
                                                            : "bg-orange-50 text-orange-600 border-orange-100"
                                                            }`}>
                                                            <span className={`w-2 h-2 rounded-full ${driver.available ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" : "bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.5)]"}`}></span>
                                                            {driver.available ? "Ready to Ride" : "Currently Busy"}
                                                        </span>
                                                        {!driver.isActive && (
                                                            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-rose-50 text-rose-600 border border-rose-100 rounded-full text-[10px] font-black uppercase tracking-widest">
                                                                <XCircle className="w-3.5 h-3.5" /> Suspended
                                                            </span>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 text-center">
                                                    <button
                                                        onClick={() => navigate(`/DriverDetails/${driver.id}`)}
                                                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white hover:bg-rose-500 rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-lg shadow-gray-200 hover:shadow-rose-100"
                                                    >
                                                        <Eye className="w-4 h-4" />
                                                        Profile
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={5} className="px-6 py-20 text-center text-gray-500">
                                                <div className="flex flex-col items-center gap-4 py-10 opacity-40">
                                                    <div className="p-6 bg-gray-100 rounded-full">
                                                        <User className="w-12 h-12 text-gray-400" />
                                                    </div>
                                                    <p className="font-black uppercase tracking-[0.2em] text-xs">No personnel discovered</p>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="p-8 border-t border-gray-100 flex items-center justify-between bg-gray-50/30">
                            <p className="text-xs text-gray-500 font-black uppercase tracking-widest">
                                Fleet Deployment: {drivers.length} of {data?.totalDrivers || 0} units
                            </p>
                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                    disabled={currentPage === 1 || isLoading}
                                    className="px-5 py-2 bg-white border border-gray-200 rounded-xl text-xs font-black text-gray-500 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 disabled:opacity-30 transition-all uppercase tracking-widest shadow-sm"
                                >
                                    Previous
                                </button>
                                <div className="flex gap-2">
                                    {[...Array(totalPages)].map((_, i) => (
                                        <button
                                            key={i + 1}
                                            onClick={() => setCurrentPage(i + 1)}
                                            className={`w-10 h-10 rounded-xl text-xs font-black transition-all shadow-sm ${currentPage === i + 1
                                                ? "bg-rose-500 text-white shadow-rose-200"
                                                : "bg-white text-gray-400 hover:bg-rose-50 border border-gray-100"
                                                }`}
                                        >
                                            {i + 1}
                                        </button>
                                    ))}
                                </div>
                                <button
                                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                    disabled={currentPage === totalPages || isLoading}
                                    className="px-5 py-2 bg-white border border-gray-200 rounded-xl text-xs font-black text-gray-500 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 disabled:opacity-30 transition-all uppercase tracking-widest shadow-sm"
                                >
                                    Next
                                </button>
                            </div>
                        </div>
                    </div>
                </main>

                {/* Create Driver Modal */}
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <div
                            className="absolute inset-0 bg-gray-900/60 backdrop-blur-md transition-opacity"
                            onClick={() => setIsModalOpen(false)}
                        ></div>

                        <div className="relative bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
                            <div className="relative h-32 bg-rose-500 flex items-center px-10">
                                <div className="absolute -right-16 -top-16 w-64 h-64 bg-rose-400 rounded-full opacity-20"></div>
                                <div className="relative z-10">
                                    <h3 className="text-2xl font-black text-white italic">Onboard New Pilot</h3>
                                    <p className="text-rose-100 text-xs font-bold uppercase tracking-widest">Excellence in every mile</p>
                                </div>
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="absolute top-8 right-8 p-2 bg-white/20 hover:bg-white/40 text-white rounded-xl transition-all"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="p-10 space-y-8 max-h-[70vh] overflow-y-auto custom-scrollbar font-bold">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Full Name</label>
                                        <input
                                            required
                                            name="name"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                            placeholder="Enter driver name"
                                            className="w-full px-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-rose-500 focus:ring-4 focus:ring-rose-500/10 transition-all outline-none text-gray-800 placeholder:text-gray-300"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">License Number</label>
                                        <input
                                            required
                                            name="licenseNumber"
                                            value={formData.licenseNumber}
                                            onChange={handleInputChange}
                                            placeholder="UP80-202X-0000000"
                                            className="w-full px-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-rose-500 focus:ring-4 focus:ring-rose-500/10 transition-all outline-none text-gray-800 placeholder:text-gray-300 font-mono"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Experience (Years)</label>
                                        <input
                                            required
                                            type="number"
                                            name="experienceYears"
                                            value={formData.experienceYears}
                                            onChange={handleInputChange}
                                            placeholder="E.g. 5"
                                            className="w-full px-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-rose-500 focus:ring-4 focus:ring-rose-500/10 transition-all outline-none text-gray-800 placeholder:text-gray-300"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Base Location</label>
                                        <input
                                            name="location"
                                            value={formData.location}
                                            onChange={handleInputChange}
                                            placeholder="City, State"
                                            className="w-full px-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-rose-500 focus:ring-4 focus:ring-rose-500/10 transition-all outline-none text-gray-800 placeholder:text-gray-300"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Driver's Portrait</label>
                                    <div
                                        onClick={() => fileInputRef.current?.click()}
                                        className={`relative h-48 rounded-4xl border-2 border-dashed transition-all flex flex-col items-center justify-center cursor-pointer overflow-hidden ${imagePreview ? "border-rose-500" : "border-gray-200 hover:border-rose-400 hover:bg-rose-50/30"
                                            }`}
                                    >
                                        {imagePreview ? (
                                            <>
                                                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                                <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 flex items-center justify-center transition-opacity">
                                                    <Upload className="w-8 h-8 text-white" />
                                                </div>
                                            </>
                                        ) : (
                                            <>
                                                <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center mb-3">
                                                    <Upload className="w-6 h-6 text-gray-400" />
                                                </div>
                                                <p className="text-gray-500 text-sm">Tap to drop personnel portrait</p>
                                                <p className="text-gray-300 text-[10px] font-black uppercase tracking-widest mt-2">JPG, PNG up to 5MB</p>
                                            </>
                                        )}
                                        <input
                                            type="file"
                                            ref={fileInputRef}
                                            onChange={handleImageChange}
                                            className="hidden"
                                            accept="image/*"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-8">
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Operational Status</label>
                                        <div className="flex bg-gray-50 p-1.5 rounded-2xl border border-transparent">
                                            <button
                                                type="button"
                                                onClick={() => setFormData(p => ({ ...p, available: "true" }))}
                                                className={`flex-1 py-3 text-[10px] uppercase font-black rounded-xl transition-all ${formData.available === "true" ? "bg-white text-emerald-600 shadow-sm" : "text-gray-400"
                                                    }`}
                                            >
                                                Available
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setFormData(p => ({ ...p, available: "false" }))}
                                                className={`flex-1 py-3 text-[10px] uppercase font-black rounded-xl transition-all ${formData.available === "false" ? "bg-white text-orange-600 shadow-sm" : "text-gray-400"
                                                    }`}
                                            >
                                                On Duty
                                            </button>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Account Visibility</label>
                                        <div className="flex bg-gray-50 p-1.5 rounded-2xl border border-transparent">
                                            <button
                                                type="button"
                                                onClick={() => setFormData(p => ({ ...p, isActive: "true" }))}
                                                className={`flex-1 py-3 text-[10px] uppercase font-black rounded-xl transition-all ${formData.isActive === "true" ? "bg-white text-rose-500 shadow-sm" : "text-gray-400"
                                                    }`}
                                            >
                                                Active
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setFormData(p => ({ ...p, isActive: "false" }))}
                                                className={`flex-1 py-3 text-[10px] uppercase font-black rounded-xl transition-all ${formData.isActive === "false" ? "bg-white text-gray-600 shadow-sm" : "text-gray-400"
                                                    }`}
                                            >
                                                Hidden
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-6 border-t border-gray-50 flex gap-4">
                                    <button
                                        type="button"
                                        onClick={() => setIsModalOpen(false)}
                                        className="flex-1 py-4 text-xs font-black uppercase tracking-widest text-gray-400 hover:text-gray-600 transition-colors"
                                    >
                                        Abort Mission
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={createDriverMutation.isPending}
                                        className="flex-2 py-4 bg-gray-900 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-rose-500 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                                    >
                                        {createDriverMutation.isPending ? (
                                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        ) : (
                                            <>
                                                <CheckCircle2 className="w-5 h-5" />
                                                Onboard Pilot
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Drivers;
