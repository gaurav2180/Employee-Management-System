// import { useEffect, useState } from "react";
// import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
// import { useEmployees } from "../hooks/useEmployees";
// import { UsersIcon, CurrencyRupeeIcon, BuildingOfficeIcon } from "@heroicons/react/24/outline";

// const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#EC4899"];

// export default function Dashboard() {
//   const { employees } = useEmployees();
//   const [stats, setStats] = useState({
//     total: 0,
//     avgSalary: 0,
//     departments: []
//   });

//   useEffect(() => {
//     if (employees.length > 0) {
//       const total = employees.length;
//       const avgSalary = Math.round(employees.reduce((sum, emp) => sum + emp.salary, 0) / total);
//       const deptCount = employees.reduce((acc, emp) => {
//         acc[emp.department] = (acc[emp.department] || 0) + 1;
//         return acc;
//       }, {});

//       setStats({ 
//         total, 
//         avgSalary, 
//         departments: Object.entries(deptCount).map(([name, value]) => ({ name, value }))
//       });
//     } else {
//       setStats({ total: 0, avgSalary: 0, departments: [] });
//     }
//   }, [employees]);

//   const salaryData = [
//     { range: "< 5L", employees: employees.filter(e => e.salary < 500000).length },
//     { range: "5L-7.5L", employees: employees.filter(e => e.salary >= 500000 && e.salary < 750000).length },
//     { range: "7.5L+", employees: employees.filter(e => e.salary >= 750000).length }
//   ];

//   const statCards = [
//     {
//       title: "Total Employees",
//       value: stats.total,
//       icon: UsersIcon,
//       gradient: "from-blue-500 to-blue-600",
//       bgGradient: "from-blue-50 to-blue-100",
//       textColor: "text-blue-600"
//     },
//     {
//       title: "Average Salary",
//       value: `₹${stats.avgSalary.toLocaleString()}`,
//       icon: CurrencyRupeeIcon,
//       gradient: "from-green-500 to-emerald-600",
//       bgGradient: "from-green-50 to-emerald-100",
//       textColor: "text-green-600"
//     },
//     {
//       title: "Departments",
//       value: stats.departments.length,
//       icon: BuildingOfficeIcon,
//       gradient: "from-purple-500 to-purple-600",
//       bgGradient: "from-purple-50 to-purple-100",
//       textColor: "text-purple-600"
//     }
//   ];

//   return (
//     <div className="space-y-8">
//       {/* Stats cards */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         {statCards.map((card, index) => {
//           const Icon = card.icon;
//           return (
//             <div 
//               key={index}
//               className={`relative overflow-hidden bg-gradient-to-br ${card.bgGradient} p-6 rounded-2xl border border-white/60 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
//             >
//               <div className="flex items-start justify-between">
//                 <div className="flex-1">
//                   <p className="text-sm font-medium text-slate-600 mb-2">{card.title}</p>
//                   <p className={`text-3xl font-bold ${card.textColor}`}>{card.value}</p>
//                 </div>
//                 <div className={`w-14 h-14 bg-gradient-to-br ${card.gradient} rounded-xl flex items-center justify-center shadow-lg`}>
//                   <Icon className="h-7 w-7 text-white" />
//                 </div>
//               </div>
//               <div className={`absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-br ${card.gradient} opacity-10 rounded-full`}></div>
//             </div>
//           );
//         })}
//       </div>

//       {/* Charts */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* Pie Chart - Department Distribution */}
//         <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/60 shadow-lg">
//           <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
//             <div className="w-2 h-6 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full mr-3"></div>
//             Department Distribution
//           </h3>
//           {stats.departments.length > 0 ? (
//             <div className="h-80 w-full">
//               <ResponsiveContainer width="100%" height="100%">
//                 <PieChart>
//                   <Pie
//                     data={stats.departments}
//                     cx="50%"
//                     cy="50%"
//                     labelLine={false}
//                     label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
//                     outerRadius={100}
//                     fill="#8884d8"
//                     dataKey="value"
//                   >
//                     {stats.departments.map((entry, index) => (
//                       <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//                     ))}
//                   </Pie>
//                   <Tooltip 
//                     contentStyle={{ 
//                       backgroundColor: 'white', 
//                       border: '1px solid #e2e8f0',
//                       borderRadius: '12px',
//                       boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
//                     }}
//                   />
//                 </PieChart>
//               </ResponsiveContainer>
//             </div>
//           ) : (
//             <div className="flex items-center justify-center h-80 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl border-2 border-dashed border-slate-300">
//               <div className="text-center text-slate-500">
//                 <div className="text-6xl mb-4">📊</div>
//                 <p className="text-sm font-medium">Add employees to see distribution</p>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Bar Chart - Salary Distribution */}
//         <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/60 shadow-lg overflow-hidden">
//           <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
//             <div className="w-2 h-6 bg-gradient-to-b from-green-500 to-emerald-600 rounded-full mr-3"></div>
//             Salary Distribution
//           </h3>
//           {employees.length > 0 ? (
//             <div className="h-80 w-full">
//               <ResponsiveContainer width="99%" height="100%">
//                 <BarChart 
//                   data={salaryData}
//                   margin={{ top: 20, right: 20, left: 0, bottom: 20 }}
//                 >
//                   <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
//                   <XAxis 
//                     dataKey="range" 
//                     stroke="#64748b"
//                     style={{ fontSize: '14px', fontWeight: '500' }}
//                   />
//                   <YAxis 
//                     stroke="#64748b"
//                     style={{ fontSize: '14px', fontWeight: '500' }}
//                   />
//                   <Tooltip 
//                     contentStyle={{ 
//                       backgroundColor: 'white', 
//                       border: '1px solid #e2e8f0',
//                       borderRadius: '12px',
//                       boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
//                     }}
//                     labelStyle={{ fontWeight: 'bold', color: '#1e293b' }}
//                   />
//                   <Bar 
//                     dataKey="employees" 
//                     fill="url(#colorGradient)" 
//                     radius={[8, 8, 0, 0]}
//                     maxBarSize={80}
//                   />
//                   <defs>
//                     <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
//                       <stop offset="0%" stopColor="#3B82F6" />
//                       <stop offset="100%" stopColor="#2563EB" />
//                     </linearGradient>
//                   </defs>
//                 </BarChart>
//               </ResponsiveContainer>
//             </div>
//           ) : (
//             <div className="flex items-center justify-center h-80 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl border-2 border-dashed border-slate-300">
//               <div className="text-center text-slate-500">
//                 <div className="text-6xl mb-4">📈</div>
//                 <p className="text-sm font-medium">Add employees to see salary distribution</p>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }


// import { useEffect, useState } from "react";
// import axios from "axios";
// import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
// import { UsersIcon, CurrencyRupeeIcon, BuildingOfficeIcon } from "@heroicons/react/24/outline";

// const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#EC4899"];

// export default function Dashboard() {
//   const [employees, setEmployees] = useState([]);
//   const [stats, setStats] = useState({
//     total: 0,
//     avgSalary: 0,
//     departments: []
//   });

//   // ✅ FIXED: Fetch employees directly
//   useEffect(() => {
//     const fetchEmployees = async () => {
//       try {
//         const response = await axios.get("http://localhost:5000/employees");
//         setEmployees(response.data);
//       } catch (error) {
//         console.error("Error fetching employees:", error);
//       }
//     };
//     fetchEmployees();
//   }, []);

//   useEffect(() => {
//     if (employees.length > 0) {
//       const total = employees.length;
//       const avgSalary = Math.round(employees.reduce((sum, emp) => sum + emp.salary, 0) / total);
//       const deptCount = employees.reduce((acc, emp) => {
//         acc[emp.department] = (acc[emp.department] || 0) + 1;
//         return acc;
//       }, {});

//       setStats({ 
//         total, 
//         avgSalary, 
//         departments: Object.entries(deptCount).map(([name, value]) => ({ name, value }))
//       });
//     } else {
//       setStats({ total: 0, avgSalary: 0, departments: [] });
//     }
//   }, [employees]);

//   const salaryData = [
//     { range: "< 5L", employees: employees.filter(e => e.salary < 500000).length },
//     { range: "5L-7.5L", employees: employees.filter(e => e.salary >= 500000 && e.salary < 750000).length },
//     { range: "7.5L+", employees: employees.filter(e => e.salary >= 750000).length }
//   ];

//   const statCards = [
//     {
//       title: "Total Employees",
//       value: stats.total,
//       icon: UsersIcon,
//       gradient: "from-blue-500 to-blue-600",
//       bgGradient: "from-blue-50 to-blue-100",
//       textColor: "text-blue-600"
//     },
//     {
//       title: "Average Salary",
//       value: `₹${stats.avgSalary.toLocaleString()}`,
//       icon: CurrencyRupeeIcon,
//       gradient: "from-green-500 to-emerald-600",
//       bgGradient: "from-green-50 to-emerald-100",
//       textColor: "text-green-600"
//     },
//     {
//       title: "Departments",
//       value: stats.departments.length,
//       icon: BuildingOfficeIcon,
//       gradient: "from-purple-500 to-purple-600",
//       bgGradient: "from-purple-50 to-purple-100",
//       textColor: "text-purple-600"
//     }
//   ];

//   return (
//     <div className="space-y-8">
//       {/* Stats cards */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         {statCards.map((card, index) => {
//           const Icon = card.icon;
//           return (
//             <div 
//               key={index}
//               className={`relative overflow-hidden bg-gradient-to-br ${card.bgGradient} p-6 rounded-2xl border border-white/60 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
//             >
//               <div className="flex items-start justify-between">
//                 <div className="flex-1">
//                   <p className="text-sm font-medium text-slate-600 mb-2">{card.title}</p>
//                   <p className={`text-3xl font-bold ${card.textColor}`}>{card.value}</p>
//                 </div>
//                 <div className={`w-14 h-14 bg-gradient-to-br ${card.gradient} rounded-xl flex items-center justify-center shadow-lg`}>
//                   <Icon className="h-7 w-7 text-white" />
//                 </div>
//               </div>
//               <div className={`absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-br ${card.gradient} opacity-10 rounded-full`}></div>
//             </div>
//           );
//         })}
//       </div>

//       {/* Charts */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* Pie Chart - Department Distribution */}
//         <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/60 shadow-lg">
//           <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
//             <div className="w-2 h-6 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full mr-3"></div>
//             Department Distribution
//           </h3>
//           {stats.departments.length > 0 ? (
//             <div className="h-80 w-full">
//               <ResponsiveContainer width="100%" height="100%">
//                 <PieChart>
//                   <Pie
//                     data={stats.departments}
//                     cx="50%"
//                     cy="50%"
//                     labelLine={false}
//                     label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
//                     outerRadius={100}
//                     fill="#8884d8"
//                     dataKey="value"
//                   >
//                     {stats.departments.map((entry, index) => (
//                       <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
//                     ))}
//                   </Pie>
//                   <Tooltip 
//                     contentStyle={{ 
//                       backgroundColor: 'white', 
//                       border: '1px solid #e2e8f0',
//                       borderRadius: '12px',
//                       boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
//                     }}
//                   />
//                 </PieChart>
//               </ResponsiveContainer>
//             </div>
//           ) : (
//             <div className="flex items-center justify-center h-80 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl border-2 border-dashed border-slate-300">
//               <div className="text-center text-slate-500">
//                 <div className="text-6xl mb-4">📊</div>
//                 <p className="text-sm font-medium">Add employees to see distribution</p>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Bar Chart - Salary Distribution */}
//         <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/60 shadow-lg overflow-hidden">
//           <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
//             <div className="w-2 h-6 bg-gradient-to-b from-green-500 to-emerald-600 rounded-full mr-3"></div>
//             Salary Distribution
//           </h3>
//           {employees.length > 0 ? (
//             <div className="h-80 w-full">
//               <ResponsiveContainer width="99%" height="100%">
//                 <BarChart 
//                   data={salaryData}
//                   margin={{ top: 20, right: 20, left: 0, bottom: 20 }}
//                 >
//                   <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
//                   <XAxis 
//                     dataKey="range" 
//                     stroke="#64748b"
//                     style={{ fontSize: '14px', fontWeight: '500' }}
//                   />
//                   <YAxis 
//                     stroke="#64748b"
//                     style={{ fontSize: '14px', fontWeight: '500' }}
//                   />
//                   <Tooltip 
//                     contentStyle={{ 
//                       backgroundColor: 'white', 
//                       border: '1px solid #e2e8f0',
//                       borderRadius: '12px',
//                       boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
//                     }}
//                     labelStyle={{ fontWeight: 'bold', color: '#1e293b' }}
//                   />
//                   <Bar 
//                     dataKey="employees" 
//                     fill="url(#colorGradient)" 
//                     radius={[8, 8, 0, 0]}
//                     maxBarSize={80}
//                   />
//                   <defs>
//                     <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
//                       <stop offset="0%" stopColor="#3B82F6" />
//                       <stop offset="100%" stopColor="#2563EB" />
//                     </linearGradient>
//                   </defs>
//                 </BarChart>
//               </ResponsiveContainer>
//             </div>
//           ) : (
//             <div className="flex items-center justify-center h-80 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl border-2 border-dashed border-slate-300">
//               <div className="text-center text-slate-500">
//                 <div className="text-6xl mb-4">📈</div>
//                 <p className="text-sm font-medium">Add employees to see salary distribution</p>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import axios from "axios";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { UsersIcon, CurrencyRupeeIcon, BuildingOfficeIcon } from "@heroicons/react/24/outline";

const COLORS = ["#3B82F6", "#10B981", "#F59E0B", "#EF4444", "#8B5CF6", "#EC4899"];

export default function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    avgSalary: 0,
    departments: []
  });

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await axios.get("http://localhost:5000/employees");
        setEmployees(response.data);
      } catch (error) {
        console.error("Error fetching employees:", error);
      }
    };
    fetchEmployees();
  }, []);

  useEffect(() => {
    if (employees.length > 0) {
      const total = employees.length;
      const avgSalary = Math.round(employees.reduce((sum, emp) => sum + emp.salary, 0) / total);
      const deptCount = employees.reduce((acc, emp) => {
        acc[emp.department] = (acc[emp.department] || 0) + 1;
        return acc;
      }, {});

      setStats({ 
        total, 
        avgSalary, 
        departments: Object.entries(deptCount).map(([name, value]) => ({ name, value }))
      });
    } else {
      setStats({ total: 0, avgSalary: 0, departments: [] });
    }
  }, [employees]);

  const salaryData = [
    { range: "< 5L", employees: employees.filter(e => e.salary < 500000).length },
    { range: "5L-7.5L", employees: employees.filter(e => e.salary >= 500000 && e.salary < 750000).length },
    { range: "7.5L+", employees: employees.filter(e => e.salary >= 750000).length }
  ];

  const statCards = [
    {
      title: "Total Employees",
      value: stats.total,
      icon: UsersIcon,
      gradient: "from-blue-500 to-blue-600",
      bgGradient: "from-blue-50 to-blue-100",
      textColor: "text-blue-600"
    },
    {
      title: "Average Salary",
      value: `₹${stats.avgSalary.toLocaleString()}`,
      icon: CurrencyRupeeIcon,
      gradient: "from-green-500 to-emerald-600",
      bgGradient: "from-green-50 to-emerald-100",
      textColor: "text-green-600"
    },
    {
      title: "Departments",
      value: stats.departments.length,
      icon: BuildingOfficeIcon,
      gradient: "from-purple-500 to-purple-600",
      bgGradient: "from-purple-50 to-purple-100",
      textColor: "text-purple-600"
    }
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {statCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div 
              key={index}
              className={`relative overflow-hidden bg-gradient-to-br ${card.bgGradient} p-6 rounded-2xl border border-white/60 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-600 mb-2">{card.title}</p>
                  <p className={`text-3xl font-bold ${card.textColor}`}>{card.value}</p>
                </div>
                <div className={`w-14 h-14 bg-gradient-to-br ${card.gradient} rounded-xl flex items-center justify-center shadow-lg`}>
                  <Icon className="h-7 w-7 text-white" />
                </div>
              </div>
              <div className={`absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-br ${card.gradient} opacity-10 rounded-full`}></div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/60 shadow-lg">
          <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
            <div className="w-2 h-6 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full mr-3"></div>
            Department Distribution
          </h3>
          {stats.departments.length > 0 ? (
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats.departments}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {stats.departments.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e2e8f0',
                      borderRadius: '12px',
                      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex items-center justify-center h-80 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl border-2 border-dashed border-slate-300">
              <div className="text-center text-slate-500">
                <div className="text-6xl mb-4">📊</div>
                <p className="text-sm font-medium">Add employees to see distribution</p>
              </div>
            </div>
          )}
        </div>

        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-200/60 shadow-lg overflow-hidden">
          <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center">
            <div className="w-2 h-6 bg-gradient-to-b from-green-500 to-emerald-600 rounded-full mr-3"></div>
            Salary Distribution
          </h3>
          {employees.length > 0 ? (
            <div className="h-80 w-full">
              <ResponsiveContainer width="99%" height="100%">
                <BarChart 
                  data={salaryData}
                  margin={{ top: 20, right: 20, left: 0, bottom: 20 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="range" 
                    stroke="#64748b"
                    style={{ fontSize: '14px', fontWeight: '500' }}
                  />
                  <YAxis 
                    stroke="#64748b"
                    style={{ fontSize: '14px', fontWeight: '500' }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e2e8f0',
                      borderRadius: '12px',
                      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                    }}
                    labelStyle={{ fontWeight: 'bold', color: '#1e293b' }}
                  />
                  <Bar 
                    dataKey="employees" 
                    fill="url(#colorGradient)" 
                    radius={[8, 8, 0, 0]}
                    maxBarSize={80}
                  />
                  <defs>
                    <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3B82F6" />
                      <stop offset="100%" stopColor="#2563EB" />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex items-center justify-center h-80 bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl border-2 border-dashed border-slate-300">
              <div className="text-center text-slate-500">
                <div className="text-6xl mb-4">📈</div>
                <p className="text-sm font-medium">Add employees to see salary distribution</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
