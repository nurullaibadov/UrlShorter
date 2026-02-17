import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Plus, ExternalLink, Copy, Trash2, BarChart3, Link2, MousePointerClick } from "lucide-react";
import { useState } from "react";

const mockLinks = [
  { id: "1", original: "https://www.example.com/very/long/url/path/to/page", short: "urlshorter.az/abc123", clicks: 1247, status: "active", date: "2026-02-15" },
  { id: "2", original: "https://docs.google.com/spreadsheets/d/1234567890/edit", short: "urlshorter.az/xyz789", clicks: 856, status: "active", date: "2026-02-14" },
  { id: "3", original: "https://github.com/user/repository/pull/42", short: "urlshorter.az/gh42pr", clicks: 423, status: "active", date: "2026-02-13" },
  { id: "4", original: "https://medium.com/@user/some-really-long-article-title", short: "urlshorter.az/med001", clicks: 98, status: "inactive", date: "2026-02-10" },
];

const Dashboard = () => {
  const { t } = useLanguage();
  const [links] = useState(mockLinks);

  const stats = [
    { label: t("totalLinks"), value: "24", icon: Link2 },
    { label: t("totalClicks"), value: "12,847", icon: MousePointerClick },
    { label: t("activeLinks"), value: "21", icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-display font-bold text-foreground">{t("dashboardTitle")}</h1>
              <p className="text-muted-foreground mt-1">{t("dashboardSubtitle")}</p>
            </div>
            <button className="px-5 py-2.5 rounded-xl gradient-bg text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity flex items-center gap-2">
              <Plus className="w-4 h-4" />
              {t("createNew")}
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {stats.map((stat) => (
              <div key={stat.label} className="glass-card rounded-2xl p-5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center shrink-0">
                  <stat.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <div className="text-2xl font-display font-bold text-foreground">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Links Table */}
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-6 py-4">{t("shortUrl")}</th>
                    <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-6 py-4 hidden md:table-cell">{t("originalUrl")}</th>
                    <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-6 py-4">{t("clicks")}</th>
                    <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider px-6 py-4 hidden sm:table-cell">{t("status")}</th>
                    <th className="text-right text-xs font-medium text-muted-foreground uppercase tracking-wider px-6 py-4">{t("actions")}</th>
                  </tr>
                </thead>
                <tbody>
                  {links.map((link, i) => (
                    <motion.tr
                      key={link.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.05 }}
                      className="border-b border-border/50 hover:bg-muted/30 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <span className="text-sm font-medium text-primary">{link.short}</span>
                      </td>
                      <td className="px-6 py-4 hidden md:table-cell">
                        <span className="text-sm text-muted-foreground truncate block max-w-[300px]">{link.original}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm font-medium text-foreground">{link.clicks.toLocaleString()}</span>
                      </td>
                      <td className="px-6 py-4 hidden sm:table-cell">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          link.status === "active" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                        }`}>
                          {link.status === "active" ? t("active") : t("inactive")}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-1">
                          <button className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
                            <Copy className="w-4 h-4" />
                          </button>
                          <button className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
                            <ExternalLink className="w-4 h-4" />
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
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
