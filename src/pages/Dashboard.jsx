import React, { useState, useEffect } from "react";
import { Clock, CheckCircle2, Package, TrendingUp } from "lucide-react";
import { format } from "date-fns";
import QuickStats from "../components/dashboard/QuickStats";
import TodayOrders from "../components/dashboard/TodayOrders";
import QuickActions from "../components/dashboard/QuickActions";

const Order = {
  list: async () => [
    { id: 1, created_date: new Date(), is_paid: true, total_amount: 200, status: "pending" },
    { id: 2, created_date: new Date(), is_paid: false, total_amount: 150, status: "in_progress" },
  ],
};

export default function Dashboard() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    const ordersData = await Order.list();
    setOrders(ordersData);
    setIsLoading(false);
  };

  const todayOrders = orders.filter(
    (order) =>
      format(new Date(order.created_date), "yyyy-MM-dd") ===
      format(new Date(), "yyyy-MM-dd")
  );

  const todayRevenue = todayOrders
    .filter((order) => order.is_paid)
    .reduce((sum, order) => sum + order.total_amount, 0);

  const pendingOrders = orders.filter((o) => o.status === "pending").length;
  const readyOrders = orders.filter((o) => o.status === "ready").length;
  const inProgressOrders = orders.filter((o) => o.status === "in_progress").length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
              Good {new Date().getHours() < 12 ? "Morning" : new Date().getHours() < 18 ? "Afternoon" : "Evening"}!
            </h1>
            <p className="text-gray-600 mt-2 text-lg">
              Welcome back to your laundry shop dashboard
            </p>
            <p className="text-blue-600 font-medium">
              {format(new Date(), "EEEE, MMMM do, yyyy")}
            </p>
          </div>
          <QuickActions />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <QuickStats title="Today's Revenue" value={`₱${todayRevenue.toFixed(2)}`} icon={TrendingUp} />
          <QuickStats title="Pending" value={pendingOrders} icon={Clock} />
          <QuickStats title="Ready" value={readyOrders} icon={CheckCircle2} />
          <QuickStats title="In Progress" value={inProgressOrders} icon={Package} />
        </div>

        <TodayOrders orders={todayOrders} isLoading={isLoading} onRefresh={loadData} />
      </div>
    </div>
  );
}
