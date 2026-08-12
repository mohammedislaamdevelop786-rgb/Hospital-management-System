import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  CalendarDays,
  CreditCard,
  HeartPulse,
  LayoutDashboard,
  Menu,
  Plus,
  Search,
  Stethoscope,
  Users,
  X,
} from "lucide-react";

const stats = [
  { label: "Total Patients", value: "1,284", icon: Users, change: "+12% this month" },
  { label: "Appointments", value: "86", icon: CalendarDays, change: "24 today" },
  { label: "Doctors", value: "42", icon: Stethoscope, change: "8 available" },
  { label: "Revenue", value: "₹8.4L", icon: CreditCard, change: "+18% this month" },
];

const patients = [
  { id: "P-1001", name: "Ayaan Khan", age: 32, gender: "Male", problem: "Fever", status: "Admitted" },
  { id: "P-1002", name: "Sara Ali", age: 27, gender: "Female", problem: "Migraine", status: "OPD" },
  { id: "P-1003", name: "Rohit Das", age: 45, gender: "Male", problem: "Diabetes", status: "Follow-up" },
  { id: "P-1004", name: "Nisha Verma", age: 39, gender: "Female", problem: "Chest Pain", status: "Emergency" },
];

const doctors = [
  { name: "Dr. Iqbal Ansari", dept: "Cardiology", time: "10:00 AM - 2:00 PM", status: "Available" },
  { name: "Dr. Fatima Noor", dept: "Neurology", time: "12:00 PM - 5:00 PM", status: "Busy" },
  { name: "Dr. Arjun Mehta", dept: "Orthopedic", time: "9:00 AM - 1:00 PM", status: "Available" },
];

const appointments = [
  { patient: "Ayaan Khan", doctor: "Dr. Iqbal Ansari", time: "10:30 AM", type: "Consultation" },
  { patient: "Sara Ali", doctor: "Dr. Fatima Noor", time: "11:15 AM", type: "Checkup" },
  { patient: "Nisha Verma", doctor: "Dr. Iqbal Ansari", time: "12:00 PM", type: "Emergency" },
];

const navItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Patients", icon: Users },
  { name: "Doctors", icon: Stethoscope },
  { name: "Appointments", icon: CalendarDays },
  { name: "Billing", icon: CreditCard },
];

function Badge({ children, tone = "default" }) {
  const tones = {
    default: "bg-slate-100 text-slate-700",
    success: "bg-emerald-100 text-emerald-700",
    warning: "bg-amber-100 text-amber-700",
    danger: "bg-red-100 text-red-700",
    info: "bg-blue-100 text-blue-700",
  };
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${tones[tone]}`}>{children}</span>;
}

function statusTone(status) {
  if (status === "Available" || status === "Admitted") return "success";
  if (status === "Busy" || status === "Follow-up") return "warning";
  if (status === "Emergency") return "danger";
  return "info";
}

export default function HospitalManagementSystem() {
  const [active, setActive] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [query, setQuery] = useState("");

  const filteredPatients = useMemo(() => {
    return patients.filter((p) =>
      `${p.name} ${p.id} ${p.problem} ${p.status}`.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 bg-white p-5 shadow-xl transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl bg-blue-600 text-white shadow-lg">
              <HeartPulse size={25} />
            </div>
            <div>
              <h1 className="text-xl font-black">MediCare Pro</h1>
              <p className="text-xs text-slate-500">Hospital Management</p>
            </div>
          </div>
          <button className="lg:hidden" onClick={() => setSidebarOpen(false)}>
            <X size={22} />
          </button>
        </div>

        <nav className="space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = active === item.name;
            return (
              <button
                key={item.name}
                onClick={() => {
                  setActive(item.name);
                  setSidebarOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-bold transition ${
                  isActive ? "bg-blue-600 text-white shadow-lg" : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Icon size={19} />
                {item.name}
              </button>
            );
          })}
        </nav>

        <div className="mt-10 rounded-3xl bg-slate-900 p-5 text-white">
          <Activity className="mb-3" />
          <h3 className="font-bold">System Status</h3>
          <p className="mt-1 text-sm text-slate-300">All hospital services are running normally.</p>
        </div>
      </aside>

      <main className="lg:ml-72">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 px-5 py-4 backdrop-blur lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button className="rounded-xl bg-slate-100 p-2 lg:hidden" onClick={() => setSidebarOpen(true)}>
                <Menu size={22} />
              </button>
              <div>
                <h2 className="text-2xl font-black">{active}</h2>
                <p className="text-sm text-slate-500">Professional practice UI dashboard</p>
              </div>
            </div>
            <button className="hidden items-center gap-2 rounded-2xl bg-blue-600 px-4 py-3 text-sm font-bold text-white shadow-lg transition hover:scale-105 sm:flex">
              <Plus size={18} /> Add New
            </button>
          </div>
        </header>

        <section className="p-5 lg:p-8">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-blue-600">
                      <Icon size={24} />
                    </div>
                    <Badge tone="success">Live</Badge>
                  </div>
                  <p className="text-sm font-semibold text-slate-500">{stat.label}</p>
                  <h3 className="mt-1 text-3xl font-black">{stat.value}</h3>
                  <p className="mt-2 text-sm text-emerald-600">{stat.change}</p>
                </div>
              );
            })}
          </motion.div>

          <div className="mt-6 grid gap-6 xl:grid-cols-3">
            <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 xl:col-span-2">
              <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-xl font-black">Patient Records</h3>
                  <p className="text-sm text-slate-500">Search and manage patient details</p>
                </div>
                <div className="flex items-center gap-2 rounded-2xl bg-slate-100 px-4 py-3">
                  <Search size={18} className="text-slate-500" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search patient..."
                    className="w-full bg-transparent text-sm outline-none"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] text-left text-sm">
                  <thead>
                    <tr className="border-b text-slate-500">
                      <th className="py-3">Patient ID</th>
                      <th>Name</th>
                      <th>Age</th>
                      <th>Gender</th>
                      <th>Problem</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPatients.map((p) => (
                      <tr key={p.id} className="border-b last:border-0">
                        <td className="py-4 font-bold text-blue-600">{p.id}</td>
                        <td className="font-semibold">{p.name}</td>
                        <td>{p.age}</td>
                        <td>{p.gender}</td>
                        <td>{p.problem}</td>
                        <td><Badge tone={statusTone(p.status)}>{p.status}</Badge></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <h3 className="text-xl font-black">Today’s Appointments</h3>
                <div className="mt-5 space-y-4">
                  {appointments.map((a, index) => (
                    <div key={index} className="rounded-2xl bg-slate-50 p-4">
                      <div className="flex items-center justify-between gap-3">
                        <h4 className="font-bold">{a.patient}</h4>
                        <Badge tone={a.type === "Emergency" ? "danger" : "info"}>{a.time}</Badge>
                      </div>
                      <p className="mt-1 text-sm text-slate-500">{a.doctor}</p>
                      <p className="text-sm font-semibold text-slate-700">{a.type}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
                <h3 className="text-xl font-black">Doctors On Duty</h3>
                <div className="mt-5 space-y-4">
                  {doctors.map((d) => (
                    <div key={d.name} className="flex items-center justify-between gap-3 rounded-2xl bg-slate-50 p-4">
                      <div>
                        <h4 className="font-bold">{d.name}</h4>
                        <p className="text-sm text-slate-500">{d.dept}</p>
                        <p className="text-xs text-slate-400">{d.time}</p>
                      </div>
                      <Badge tone={statusTone(d.status)}>{d.status}</Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
