import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { ArrowRight, Copy, Check, Link2, Sparkles } from "lucide-react";

const HeroSection = () => {
  const { t } = useLanguage();
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [copied, setCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleShorten = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    const slug = Math.random().toString(36).substring(2, 8);
    setShortUrl(`urlshorter.az/${slug}`);
    setIsLoading(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(`https://${shortUrl}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-12 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full hero-glow animate-pulse-glow" />
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full hero-glow opacity-30" />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full hero-glow opacity-20" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card-elevated text-sm font-medium text-foreground mb-8"
          >
            <Sparkles className="w-4 h-4 text-accent" />
            #1 URL Shortener in Azerbaijan
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold leading-[1.1] mb-6 text-foreground">
            {t("heroTitle")}
            <br />
            <span className="gradient-text">{t("heroTitleAccent")}</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
            {t("heroSubtitle")}
          </p>

          {/* URL Shortener Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            onSubmit={handleShorten}
            className="max-w-2xl mx-auto"
          >
            <div className="flex flex-col sm:flex-row gap-3 p-2.5 rounded-2xl glass-card-elevated">
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder={t("pasteUrl")}
                className="flex-1 px-5 py-3.5 bg-background rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm sm:text-base border border-border"
                required
              />
              <button
                type="submit"
                disabled={isLoading}
                className="px-7 py-3.5 rounded-xl gradient-bg text-primary-foreground font-semibold text-sm sm:text-base hover:opacity-90 transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                ) : (
                  <>
                    {t("shortenBtn")}
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </motion.form>

          {/* Result */}
          {shortUrl && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 inline-flex items-center gap-3 px-6 py-3.5 rounded-xl glass-card-elevated"
            >
              <Link2 className="w-4 h-4 text-primary" />
              <span className="text-primary font-semibold text-sm sm:text-base">{shortUrl}</span>
              <button
                onClick={handleCopy}
                className="p-2 rounded-lg hover:bg-muted transition-colors"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-success" />
                ) : (
                  <Copy className="w-4 h-4 text-muted-foreground" />
                )}
              </button>
            </motion.div>
          )}

          {/* Trusted By */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8 text-xs text-muted-foreground"
          >
            Trusted by 52,000+ users worldwide
          </motion.p>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="max-w-3xl mx-auto mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { label: t("statsLinks"), value: "2.4M+" },
            { label: t("statsClicks"), value: "148M+" },
            { label: t("statsUsers"), value: "52K+" },
            { label: t("statsUptime"), value: "99.9%" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.1 }}
              className="text-center p-5 rounded-2xl glass-card"
            >
              <div className="text-2xl sm:text-3xl font-display font-bold gradient-text">{stat.value}</div>
              <div className="text-xs sm:text-sm text-muted-foreground mt-1.5">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
