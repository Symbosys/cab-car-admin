import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { UserPlus, Shield, Mail, Lock, User, Trash2, ShieldCheck, ShieldAlert, X, CheckCircle2 } from "lucide-react";
import { useAdmins, useCreateAdmin, useDeleteAdmin } from "../api/hooks/useAdmin";
import { toast } from "react-toastify";

const AddAdmin = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "sub_admin" as "admin" | "sub_admin",
  });

  const { data: admins, isLoading } = useAdmins();
  const createAdminMutation = useCreateAdmin();
  const deleteAdminMutation = useDeleteAdmin();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createAdminMutation.mutateAsync(formData);
      toast.success("Sub-admin onboarded successfully!");
      setIsModalOpen(false);
      setFormData({ name: "", email: "", password: "", role: "sub_admin" });
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to create admin");
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm("Are you sure you want to revoke this admin's access?")) {
      try {
        await deleteAdminMutation.mutateAsync(id);
        toast.success("Admin access revoked.");
      } catch (err: any) {
        toast.error("Failed to delete admin.");
      }
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50">
      <Sidebar />
      <div className="flex flex-col flex-1 md:ml-64 pt-16">
        <Header title="Administrative Control" />

        <main className="p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl font-black text-gray-900 tracking-tight">System Access</h2>
              <p className="text-sm text-gray-500 font-medium italic">Manage administrative privileges and access levels</p>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-lg shadow-gray-200 hover:bg-rose-500 transition-all hover:scale-105 active:scale-95"
            >
              <UserPlus className="w-4 h-4" />
              Onboard Admin
            </button>
          </div>

          <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-8 border-b border-gray-50 bg-gray-50/30">
              <h3 className="text-sm font-black text-gray-400 uppercase tracking-[0.2em]">Active Administrative Personnel</h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50/50 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
                    <th className="px-8 py-5">Personnel</th>
                    <th className="px-8 py-5">Access Level</th>
                    <th className="px-8 py-5">Security Status</th>
                    <th className="px-8 py-5 text-right">Operations</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {isLoading ? (
                    <tr>
                      <td colSpan={4} className="px-8 py-20 text-center">
                        <div className="w-10 h-10 border-3 border-rose-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Scanning Authority Matrix...</p>
                      </td>
                    </tr>
                  ) : admins && admins.length > 0 ? (
                    admins.map((admin) => (
                      <tr key={admin.id} className="hover:bg-gray-50/50 transition-colors group">
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center font-black text-xl border border-rose-100 shadow-sm">
                              {admin.name[0].toUpperCase()}
                            </div>
                            <div>
                              <p className="font-black text-gray-900 uppercase tracking-tight">{admin.name}</p>
                              <p className="text-xs text-gray-400 font-bold">{admin.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${admin.role === 'admin' ? 'bg-rose-100 text-rose-700' : 'bg-blue-100 text-blue-700'
                            }`}>
                            {admin.role === 'admin' ? <ShieldCheck className="w-3 h-3" /> : <Shield className="w-3 h-3" />}
                            {admin.role.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                            <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Verified Account</span>
                          </div>
                        </td>
                        <td className="px-8 py-6 text-right">
                          {admin.role !== 'admin' && (
                            <button
                              onClick={() => handleDelete(admin.id)}
                              className="p-3 bg-gray-50 text-gray-400 hover:bg-rose-50 hover:text-rose-600 rounded-xl transition-all group-hover:shadow-sm border border-transparent hover:border-rose-100"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} className="px-8 py-20 text-center">
                        <ShieldAlert className="w-12 h-12 text-gray-100 mx-auto mb-4" />
                        <p className="font-black text-gray-300 uppercase tracking-widest text-xs">No active administrators found</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>

        {/* Onboarding Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              className="absolute inset-0 bg-gray-900/60 backdrop-blur-md transition-opacity"
              onClick={() => setIsModalOpen(false)}
            ></div>

            <div className="relative bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
              <div className="relative h-32 bg-gray-900 flex items-center px-10">
                <div className="absolute -right-16 -top-16 w-64 h-64 bg-rose-500 rounded-full opacity-20 blur-3xl"></div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-black text-white italic">Grant Authority</h3>
                  <p className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em]">Access elevation protocol</p>
                </div>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="absolute top-8 right-8 p-2 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-10 space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Personnel Name</label>
                  <div className="relative">
                    <input
                      required
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter full name"
                      className="w-full pl-12 pr-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-rose-500 transition-all outline-none font-bold text-gray-800"
                    />
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Email Directive</label>
                  <div className="relative">
                    <input
                      required
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="admin@example.com"
                      className="w-full pl-12 pr-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-rose-500 transition-all outline-none font-bold text-gray-800"
                    />
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Secure Cipher</label>
                  <div className="relative">
                    <input
                      required
                      type="password"
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      placeholder="Minimum 8 characters"
                      className="w-full pl-12 pr-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-rose-500 transition-all outline-none font-bold text-gray-800"
                    />
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 ml-1">Clearance Level</label>
                  <div className="flex bg-gray-50 p-1.5 rounded-2xl">
                    <button
                      type="button"
                      onClick={() => setFormData(p => ({ ...p, role: "sub_admin" }))}
                      className={`flex-1 py-3 text-[10px] uppercase font-black rounded-xl transition-all ${formData.role === "sub_admin" ? "bg-white text-gray-900 shadow-sm" : "text-gray-400"
                        }`}
                    >
                      Sub Admin
                    </button>
                    <button
                      type="button"
                      disabled
                      className="flex-1 py-3 text-[10px] uppercase font-black rounded-xl text-gray-300 cursor-not-allowed"
                    >
                      Root Admin
                    </button>
                  </div>
                  <p className="text-[8px] text-gray-400 uppercase font-black text-center tracking-widest italic opacity-50">Note: Only one root administrator is permitted per system instance.</p>
                </div>

                <div className="pt-6 border-t border-gray-50 flex gap-4">
                  <button
                    type="submit"
                    disabled={createAdminMutation.isPending}
                    className="w-full py-4 bg-gray-900 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-rose-500 transition-all flex items-center justify-center gap-3 disabled:opacity-50 shadow-xl shadow-gray-200"
                  >
                    {createAdminMutation.isPending ? (
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    ) : (
                      <>
                        <CheckCircle2 className="w-5 h-5" />
                        Authorize Personnel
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

export default AddAdmin;
