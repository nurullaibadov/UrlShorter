import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Users, Link2, Settings, Shield, BarChart3, Trash2, Ban, CheckCircle } from "lucide-react";
import { useState } from "react";

const mockUsers = [
  { id: "1", name: "Ali Mammadov", email: "ali@example.com", links: 45, status: "active", joined: "2026-01-10" },
  { id: "2", name: "Aysel Huseynova", email: "aysel@example.com", links: 23, status: "active", joined: "2026-01-15" },
  { id: "3", name: "Farid Aliyev", email: "farid@example.com", links: 67, status: "active", joined: "2026-01-20" },
  { id: "4", name: "Leyla Hasanova", email: "leyla@example.com", links: 12, status: "banned", joined: "2026-02-01" },
];

const Admin = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<"users" | "links" | "settings">("users");

  const tabs = [
    { key: "users" as const, label: t("allUsers"), icon: Users },
    { key: "links" as const, label: t("allLinks"), icon: Link2 },
    { key: "settings" as const, label: t("systemSettings"), icon: Settings },
  ];

  const adminStats = [
    { label: t("statsUsers"), value: "52,431", icon: Users },
    { label: t("statsLinks"), value: "2.4M", icon: Link2 },
    { label: t("statsClicks"), value: "148M", icon: BarChart3 },
    { label: t("statsUptime"), value: "99.9%", icon: Shield },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mb-8">
            <h1 className="text-3xl font-display font-bold text-foreground">{t("adminTitle")}</h1>
            <p className="text-muted-foreground mt-1">{t("adminSubtitle")}</p>
          </div>

          {/* Admin Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {adminStats.map((stat) => (
              <div key={stat.label} className="glass-card rounded-2xl p-5 text-center">
                <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                <div className="text-2xl font-display font-bold text-foreground">{stat.value}</div>
                <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mb-6 p-1 glass-card rounded-xl w-fit">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab.key
                    ? "gradient-bg text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Users Tab */}
          {activeTab === "users" && (
            <div className="glass-card rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-6 py-4">{t("fullName")}</th>
                      <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-6 py-4 hidden md:table-cell">{t("email")}</th>
                      <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-6 py-4">{t("totalLinks")}</th>
                      <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-6 py-4 hidden sm:table-cell">{t("status")}</th>
                      <th className="text-right text-xs font-medium text-muted-foreground uppercase tracking-wider px-6 py-4">{t("actions")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockUsers.map((user, i) => (
                      <motion.tr key={user.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}
                        className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-xs font-bold text-primary-foreground">
                              {user.name.charAt(0)}
                            </div>
                            <span className="text-sm font-medium text-foreground">{user.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 hidden md:table-cell text-sm text-muted-foreground">{user.email}</td>
                        <td className="px-6 py-4 text-sm font-medium text-foreground">{user.links}</td>
                        <td className="px-6 py-4 hidden sm:table-cell">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            user.status === "active" ? "bg-primary/10 text-primary" : "bg-destructive/10 text-destructive"
                          }`}>
                            {user.status === "active" ? <CheckCircle className="w-3 h-3" /> : <Ban className="w-3 h-3" />}
                            {user.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-1">
                            <button className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
                              <Settings className="w-4 h-4" />
                            </button>
                            <button className="p-1.5 rounded-lg hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Links Tab */}
          {activeTab === "links" && (
            <div className="glass-card rounded-2xl p-8 text-center">
              <Link2 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-display font-semibold text-foreground mb-2">{t("allLinks")}</h3>
              <p className="text-sm text-muted-foreground">Link management view coming soon.</p>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === "settings" && (
            <div className="glass-card rounded-2xl p-8 text-center">
              <Settings className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-display font-semibold text-foreground mb-2">{t("systemSettings")}</h3>
              <p className="text-sm text-muted-foreground">System settings coming soon.</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Admin;
