import { useEffect, useState } from "react";
import axios from "axios";

import { motion } from "framer-motion";

import {
    Shield,
    Activity,
    AlertTriangle,
    Database,
} from "lucide-react";

import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
} from "recharts";

function App() {

    const [apis, setApis] = useState([]);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [activities, setActivities] = useState([]);

    useEffect(() => {

        const fetchApis = () => {

            axios
                .get("http://localhost:8080/api/v1/inventory")
                .then((response) => {
                    setApis(response.data);
                })
                .catch((error) => {
                    console.error(error);
                });

        };

        // Initial Fetch
        fetchApis();

        const activityInterval = setInterval(() => {

            const randomApi =
                apis[Math.floor(Math.random() * apis.length)];

            if (!randomApi) return;

            const messages = [

                `Shadow API detected: ${randomApi.endpoint}`,
                `Zombie API flagged: ${randomApi.endpoint}`,
                `Repository rescanned: ${randomApi.repository}`,
                `Risk score updated for ${randomApi.endpoint}`,
                `New API discovered: ${randomApi.endpoint}`

            ];

            const randomMessage =
                messages[Math.floor(Math.random() * messages.length)];

            const newActivity = {
                id: Date.now(),
                message: randomMessage,
                time: new Date().toLocaleTimeString(),
            };

            setActivities((prev) => [newActivity, ...prev.slice(0, 5)]);

        }, 4000);

        // Auto Refresh Every 5 Seconds
        const interval = setInterval(fetchApis, 5000);

        // Cleanup
        return () => {

            clearInterval(interval);
            clearInterval(activityInterval);

        };

    }, []);

    const filteredApis = apis.filter((api) => {

        const matchesSearch =
            api.endpoint.toLowerCase().includes(search.toLowerCase()) ||
            api.repository.toLowerCase().includes(search.toLowerCase());

        const matchesStatus =
            statusFilter === "ALL" || api.status === statusFilter;

        return matchesSearch && matchesStatus;

    });

    const analyticsData = [

        {
            name: "ACTIVE",
            value: apis.filter(
                (api) => api.status === "ACTIVE"
            ).length,
        },

        {
            name: "ZOMBIE",
            value: apis.filter(
                (api) => api.status === "ZOMBIE"
            ).length,
        },

        {
            name: "SHADOW",
            value: apis.filter(
                (api) => api.status === "SHADOW"
            ).length,
        },

    ];

    const repositoryData = Object.values(

        apis.reduce((acc, api) => {

            if (!acc[api.repository]) {

                acc[api.repository] = {
                    repository: api.repository,
                    count: 0,
                };
            }

            acc[api.repository].count++;

            return acc;

        }, {})

    );

    return (

        <div className="min-h-screen bg-[#0a0a0a] text-white overflow-hidden relative">

            {/* Background Glow */}
            <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-cyan-500/20 blur-[120px] rounded-full"></div>

            <div className="flex">

                {/* Sidebar */}
                <div className="w-72 h-screen backdrop-blur-2xl bg-white/5 border-r border-white/10 p-6 fixed">

                    <h1 className="text-3xl font-semibold tracking-tight mb-10">
                        PhantomMesh
                    </h1>

                    <div className="space-y-4">

                        <SidebarItem
                            icon={<Shield size={20} />}
                            title="Inventory"
                        />

                        <SidebarItem
                            icon={<Activity size={20} />}
                            title="Monitoring"
                        />

                        <SidebarItem
                            icon={<AlertTriangle size={20} />}
                            title="Risk Analysis"
                        />

                        <SidebarItem
                            icon={<Database size={20} />}
                            title="Repositories"
                        />

                    </div>

                </div>

                {/* Main Content */}
                <div className="ml-72 p-10 w-full">

                    <h2 className="text-5xl font-semibold tracking-tight mb-10">
                        API Intelligence Dashboard
                    </h2>

                    <div className="space-y-8">

                        {/* Inventory Section */}
                        <div className="backdrop-blur-2xl bg-white/5 border border-white/10 rounded-3xl p-6">

                            <div className="flex justify-between items-center mb-6">

                                <div>

                                    <h3 className="text-2xl font-semibold tracking-tight">
                                        API Inventory
                                    </h3>

                                    <p className="text-sm text-gray-400 mt-2">
                                        {apis.length} APIs discovered
                                    </p>

                                </div>

                                <div className="flex gap-4">

                                    <input
                                        type="text"
                                        placeholder="Search APIs..."
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        className="
                                            px-4 py-2
                                            rounded-2xl
                                            bg-white/5
                                            border border-white/10
                                            outline-none
                                            text-sm
                                            backdrop-blur-xl
                                        "
                                    />

                                    <select
                                        value={statusFilter}
                                        onChange={(e) => setStatusFilter(e.target.value)}
                                        className="
                                            px-4 py-2
                                            rounded-2xl
                                            bg-white/5
                                            border border-white/10
                                            outline-none
                                            text-sm
                                            backdrop-blur-xl
                                        "
                                    >

                                        <option value="ALL">All</option>
                                        <option value="ACTIVE">Active</option>
                                        <option value="ZOMBIE">Zombie</option>
                                        <option value="SHADOW">Shadow</option>

                                    </select>

                                </div>

                            </div>

                            {/* Table */}
                            <div className="overflow-hidden rounded-2xl border border-white/10">

                                <table className="w-full">

                                    <thead className="bg-white/5 border-b border-white/10">

                                    <tr className="text-left text-gray-400 text-sm">

                                        <th className="p-4">Endpoint</th>
                                        <th className="p-4">Method</th>
                                        <th className="p-4">Status</th>
                                        <th className="p-4">Repository</th>

                                    </tr>

                                    </thead>

                                    <tbody>

                                    {filteredApis.map((api) => (

                                        <tr
                                            key={api.id}
                                            className="border-b border-white/5 hover:bg-white/5 transition-all"
                                        >

                                            <td className="p-4 font-mono text-sm">
                                                {api.endpoint}
                                            </td>

                                            <td className="p-4">

                                                    <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-xs">
                                                        {api.method}
                                                    </span>

                                            </td>

                                            <td className="p-4">

                                                    <span
                                                        className={`
                                                            px-3 py-1 rounded-full text-xs
                                                            ${
                                                            api.status === "ACTIVE"
                                                                ? "bg-green-500/10 text-green-300"
                                                                : api.status === "ZOMBIE"
                                                                    ? "bg-yellow-500/10 text-yellow-300"
                                                                    : "bg-red-500/10 text-red-300"
                                                        }
                                                        `}
                                                    >
                                                        {api.status}
                                                    </span>

                                            </td>

                                            <td className="p-4 text-gray-400 text-sm">
                                                {api.repository}
                                            </td>

                                        </tr>

                                    ))}

                                    </tbody>

                                </table>

                            </div>

                        </div>

                        {/* Charts Section */}
                        <div className="mt-12 grid grid-cols-2 gap-6">

                            <div className="backdrop-blur-2xl bg-white/5 border border-white/10 rounded-3xl p-6">

                                <h3 className="text-2xl font-semibold tracking-tight mb-6">
                                    API Status Distribution
                                </h3>

                                <div className="h-[300px]">

                                    <ResponsiveContainer width="100%" height="100%">

                                        <PieChart>

                                            <Pie
                                                data={analyticsData}
                                                dataKey="value"
                                                nameKey="name"
                                                outerRadius={110}
                                            >

                                                <Cell fill="#22c55e" />
                                                <Cell fill="#eab308" />
                                                <Cell fill="#ef4444" />

                                            </Pie>

                                            <Tooltip />

                                        </PieChart>

                                    </ResponsiveContainer>

                                </div>

                            </div>

                        </div>

                        <div className="backdrop-blur-2xl bg-white/5 border border-white/10 rounded-3xl p-6">

                            <h3 className="text-2xl font-semibold tracking-tight mb-6">
                                Repository Intelligence
                            </h3>

                            <div className="space-y-4">

                                {repositoryData.map((repo, index) => (

                                    <motion.div
                                        key={index}
                                        whileHover={{ scale: 1.02 }}
                                        className="
          flex justify-between items-center
          p-4
          rounded-2xl
          bg-white/5
          border border-white/10
        "
                                    >

                                        <div>

                                            <p className="font-medium">
                                                {repo.repository}
                                            </p>

                                            <p className="text-sm text-gray-400">
                                                Active repository scan
                                            </p>

                                        </div>

                                        <div className="
          px-4 py-2
          rounded-full
          bg-cyan-500/10
          text-cyan-300
          text-sm
        ">
                                            {repo.count} APIs
                                        </div>

                                    </motion.div>

                                ))}

                            </div>

                        </div>

                        <div className="mt-12 backdrop-blur-2xl bg-white/5 border border-white/10 rounded-3xl p-6">

                            <div className="flex justify-between items-center mb-6">

                                <h3 className="text-2xl font-semibold tracking-tight">
                                    Runtime Monitoring
                                </h3>

                                <div className="flex items-center gap-2">

                                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>

                                    <span className="text-sm text-gray-400">
        Live Monitoring Active
      </span>

                                </div>

                            </div>

                            <div className="space-y-4">

                                {activities.map((activity) => (

                                    <motion.div
                                        key={activity.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="
          flex justify-between items-center
          p-4
          rounded-2xl
          bg-white/5
          border border-white/10
        "
                                    >

                                        <div>

                                            <p className="font-medium">
                                                {activity.message}
                                            </p>

                                            <p className="text-sm text-gray-400 mt-1">
                                                Runtime security event
                                            </p>

                                        </div>

                                        <span className="text-xs text-gray-500">
          {activity.time}
        </span>

                                    </motion.div>

                                ))}

                            </div>

                        </div>

                        {/* Stats Cards */}
                        <div className="grid grid-cols-4 gap-6">

                            <GlassCard
                                title="Total APIs"
                                value={apis.length}
                            />

                            <GlassCard
                                title="Zombie APIs"
                                value={
                                    apis.filter(
                                        (api) => api.status === "ZOMBIE"
                                    ).length
                                }
                            />

                            <GlassCard
                                title="Shadow APIs"
                                value={
                                    apis.filter(
                                        (api) => api.status === "SHADOW"
                                    ).length
                                }
                            />

                            <GlassCard
                                title="Active APIs"
                                value={
                                    apis.filter(
                                        (api) => api.status === "ACTIVE"
                                    ).length
                                }
                            />

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

function SidebarItem({ icon, title }) {

    return (

        <motion.div
            whileHover={{ scale: 1.03 }}
            className="
                flex items-center gap-4
                px-4 py-3
                rounded-2xl
                bg-white/5
                border border-white/10
                hover:bg-white/10
                transition-all
                cursor-pointer
            "
        >

            {icon}

            <span className="text-sm font-medium">
                {title}
            </span>

        </motion.div>

    );

}

function GlassCard({ title, value }) {

    return (

        <motion.div
            whileHover={{ y: -5 }}
            className="
                backdrop-blur-2xl
                bg-white/5
                border border-white/10
                rounded-3xl
                p-6
                shadow-2xl
            "
        >

            <p className="text-sm text-gray-400 mb-3">
                {title}
            </p>

            <h3 className="text-4xl font-semibold tracking-tight">
                {value}
            </h3>

        </motion.div>

    );

}

export default App;