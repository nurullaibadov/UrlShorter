import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Zap, BarChart3, Tag, Shield, Code, QrCode } from "lucide-react";

const FeaturesSection = () => {
  const { t } = useLanguage();

  const features = [
    { icon: Zap, title: t("featureFast"), desc: t("featureFastDesc") },
    { icon: BarChart3, title: t("featureAnalytics"), desc: t("featureAnalyticsDesc") },
    { icon: Tag, title: t("featureCustom"), desc: t("featureCustomDesc") },
    { icon: Shield, title: t("featureSecure"), desc: t("featureSecureDesc") },
    { icon: Code, title: t("featureApi"), desc: t("featureApiDesc") },
    { icon: QrCode, title: t("featureQr"), desc: t("featureQrDesc") },
  ];

  return (
    <section id="features" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-display font-bold mb-4">{t("featuresTitle")}</h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">{t("featuresSubtitle")}</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 rounded-2xl glass-card group hover:border-primary/30 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-lg font-display font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
