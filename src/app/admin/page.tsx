"use client";

import { useState } from "react";
import AnalyticsDashboard from "@/components/admin/AnalyticsDashboard";

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [activeTab, setActiveTab] = useState("construction");

  const [constructionData, setConstructionData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        setLoginError(body.error || "Invalid password");
        return;
      }
      setPassword("");
      setIsAuthenticated(true);
      fetchData();
    } catch {
      setLoginError("Login failed. Please try again.");
    }
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/construction-cost");
      if (res.status === 401) {
        setIsAuthenticated(false);
        return;
      }
      const body = await res.json();
      if (res.ok && body.data) {
        setConstructionData(body.data);
      }
    } finally {
      setLoading(false);
    }
  };

  const updateCost = async (id: string, field: string, value: number) => {
    const previous = constructionData;
    setConstructionData(constructionData.map(item => item.id === id ? { ...item, [field]: value } : item));

    const res = await fetch("/api/admin/construction-cost", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, field, value }),
    });

    if (!res.ok) {
      setConstructionData(previous);
      if (res.status === 401) {
        setIsAuthenticated(false);
      } else {
        alert("Error updating");
      }
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <form onSubmit={handleLogin} className="p-8 bg-card rounded-none shadow-none border border-border">
          <h2 className="text-2xl font-bold mb-4">Admin Login</h2>
          {loginError && <p className="text-red-600 text-sm mb-4">{loginError}</p>}
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-2 border rounded mb-4 text-black"
            placeholder="Enter password"
          />
          <button type="submit" className="w-full bg-primary text-primary-foreground py-2 rounded">Login</button>
        </form>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
      
      <div className="flex gap-4 mb-6">
        <button 
          className={`px-4 py-2 rounded ${activeTab === 'construction' ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}
          onClick={() => setActiveTab('construction')}
        >
          Construction Cost
        </button>
        <button
          className={`px-4 py-2 rounded ${activeTab === 'materials' ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}
          onClick={() => alert("Not fully implemented in MVP. Check Construction Cost.")}
        >
          Material Prices
        </button>
        <button
          className={`px-4 py-2 rounded ${activeTab === 'analytics' ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}
          onClick={() => setActiveTab('analytics')}
        >
          Analytics
        </button>
      </div>

      {activeTab === 'analytics' && <AnalyticsDashboard />}

      {activeTab === 'construction' && (
        <div className="bg-card rounded-none shadow-none overflow-hidden border border-border">
          {loading ? (
            <p className="p-8 text-center">Loading data...</p>
          ) : (
            <table className="w-full text-left">
              <thead className="bg-secondary">
                <tr>
                  <th className="p-4">City</th>
                  <th className="p-4">Low Cost</th>
                  <th className="p-4">Avg Cost</th>
                  <th className="p-4">High Cost</th>
                </tr>
              </thead>
              <tbody>
                {constructionData.map(item => (
                  <tr key={item.id} className="border-t border-border">
                    <td className="p-4">{item.city}</td>
                    <td className="p-4">
                      <input 
                        type="number" 
                        value={item.cost_low} 
                        onChange={(e) => updateCost(item.id, 'cost_low', Number(e.target.value))}
                        className="p-1 border rounded w-24 text-black"
                      />
                    </td>
                    <td className="p-4">
                      <input 
                        type="number" 
                        value={item.cost_avg} 
                        onChange={(e) => updateCost(item.id, 'cost_avg', Number(e.target.value))}
                        className="p-1 border rounded w-24 text-black"
                      />
                    </td>
                    <td className="p-4">
                      <input 
                        type="number" 
                        value={item.cost_high} 
                        onChange={(e) => updateCost(item.id, 'cost_high', Number(e.target.value))}
                        className="p-1 border rounded w-24 text-black"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}
