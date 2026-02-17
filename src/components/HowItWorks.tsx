import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { ArrowRight, Link2, BarChart3, Share2 } from "lucide-react";

const HowItWorks = () => {
  const { t } = useLanguage();

  const steps = [
    {
      step: "01",
      icon: Link2,
      title: t("language") === "az" ? "URL-nizi Yapışdırın" : "Paste Your URL",
      desc: t("language") === "az"
        ? "Uzun linkinizi daxil edin və bir kliklə qısaldın."
        : "Enter your long link and shorten it with one click.",
    },
    {
      step: "02",
      icon: Share2,
      title: t("language") === "az" ? "Paylaşın" : "Share Anywhere",
      desc: t("language") === "az"
        ? "Qısa linkinizi sosial media, e-poçt və ya hər yerdə paylaşın."
        : "Share your short link on social media, email, or anywhere.",
    },
    {
      step: "03",
      icon: BarChart3,
      title: t("language") === "az" ? "Analitikanı İzləyin" : "Track Analytics",
      desc: t("language") === "az"
        ? "Klikləri, yerləri və cihazları real vaxtda izləyin."
        : "Monitor clicks, locations, and devices in real-time.",
    },
  ];

  return (
    <section className="py-24 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
            {t("language") === "az" ? "Necə İşləyir?" : "How It Works"}
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            {t("language") === "az"
              ? "Sadəcə 3 addımda linklərinizi qısaldın"
              : "Shorten your links in just 3 simple steps"}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative text-center"
            >
              {/* Connector Line */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-px border-t-2 border-dashed border-border" />
              )}

              <div className="relative z-10">
                <div className="w-24 h-24 rounded-2xl gradient-bg flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <step.icon className="w-10 h-10 text-primary-foreground" />
                </div>
                <div className="text-xs font-bold text-primary uppercase tracking-widest mb-2">
                  {t("language") === "az" ? "Addım" : "Step"} {step.step}
                </div>
                <h3 className="text-xl font-display font-semibold text-foreground mb-3">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
