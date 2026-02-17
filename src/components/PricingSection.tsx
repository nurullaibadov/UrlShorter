import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Link } from "react-router-dom";

const PricingSection = () => {
  const { t } = useLanguage();
  const isAz = t("language") === "az";

  const plans = [
    {
      name: isAz ? "Pulsuz" : "Free",
      price: "$0",
      period: isAz ? "/ay" : "/mo",
      desc: isAz ? "Başlamaq üçün mükəmməl" : "Perfect to get started",
      features: [
        isAz ? "Ayda 50 link" : "50 links/month",
        isAz ? "Əsas analitika" : "Basic analytics",
        isAz ? "Standart dəstək" : "Standard support",
        isAz ? "QR kodlar" : "QR codes",
      ],
      cta: isAz ? "Pulsuz Başla" : "Start Free",
      popular: false,
    },
    {
      name: "Pro",
      price: "$9",
      period: isAz ? "/ay" : "/mo",
      desc: isAz ? "Böyüyən komandalar üçün" : "For growing teams",
      features: [
        isAz ? "Limitsiz linklər" : "Unlimited links",
        isAz ? "Ətraflı analitika" : "Advanced analytics",
        isAz ? "Xüsusi domenlər" : "Custom domains",
        isAz ? "API girişi" : "API access",
        isAz ? "Prioritet dəstək" : "Priority support",
        isAz ? "Toplu qısaltma" : "Bulk shortening",
      ],
      cta: isAz ? "Pro-nu Seç" : "Choose Pro",
      popular: true,
    },
    {
      name: isAz ? "Müəssisə" : "Enterprise",
      price: "$49",
      period: isAz ? "/ay" : "/mo",
      desc: isAz ? "Böyük təşkilatlar üçün" : "For large organizations",
      features: [
        isAz ? "Hər şey Pro-da olanlar" : "Everything in Pro",
        isAz ? "SSO inteqrasiyası" : "SSO integration",
        isAz ? "Xüsusi SLA" : "Custom SLA",
        isAz ? "Dedicated menecər" : "Dedicated manager",
        isAz ? "Audit logları" : "Audit logs",
        isAz ? "White-label" : "White-label",
      ],
      cta: isAz ? "Əlaqə Saxla" : "Contact Us",
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground mb-4">
            {isAz ? "Sadə Qiymətlər" : "Simple Pricing"}
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            {isAz
              ? "Ehtiyaclarınıza uyğun planı seçin"
              : "Choose the plan that fits your needs"}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-2xl p-8 ${
                plan.popular
                  ? "gradient-bg text-primary-foreground shadow-2xl scale-105 z-10"
                  : "glass-card"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-accent text-accent-foreground text-xs font-bold uppercase tracking-wider">
                  {isAz ? "Populyar" : "Popular"}
                </div>
              )}

              <h3 className={`text-xl font-display font-bold mb-1 ${plan.popular ? "" : "text-foreground"}`}>
                {plan.name}
              </h3>
              <p className={`text-sm mb-6 ${plan.popular ? "opacity-80" : "text-muted-foreground"}`}>
                {plan.desc}
              </p>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-display font-bold">{plan.price}</span>
                <span className={`text-sm ${plan.popular ? "opacity-70" : "text-muted-foreground"}`}>
                  {plan.period}
                </span>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <Check className={`w-4 h-4 shrink-0 ${plan.popular ? "" : "text-primary"}`} />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                to="/register"
                className={`block w-full text-center py-3 rounded-xl font-semibold text-sm transition-all ${
                  plan.popular
                    ? "bg-background text-foreground hover:opacity-90"
                    : "gradient-bg text-primary-foreground hover:opacity-90"
                }`}
              >
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
