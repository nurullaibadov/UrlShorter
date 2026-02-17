import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const TestimonialsSection = () => {
  const { t } = useLanguage();
  const isAz = t("language") === "az";

  const testimonials = [
    {
      name: "Elvin Mammadov",
      role: isAz ? "Rəqəmsal Marketoloq" : "Digital Marketer",
      text: isAz
        ? "UrlShorterAz bizim marketinq kampaniyalarımızı tamamilə dəyişdi. Analitika inanılmazdır!"
        : "UrlShorterAz completely transformed our marketing campaigns. The analytics are incredible!",
      rating: 5,
    },
    {
      name: "Sarah Chen",
      role: isAz ? "Startap Qurucusu" : "Startup Founder",
      text: isAz
        ? "Ən yaxşı URL qısaldıcı. Sürətli, etibarlı və istifadəsi çox asandır."
        : "The best URL shortener out there. Fast, reliable, and incredibly easy to use.",
      rating: 5,
    },
    {
      name: "Nigar Huseynova",
      role: isAz ? "Məzmun Yaradıcısı" : "Content Creator",
      text: isAz
        ? "QR kod xüsusiyyəti inanılmazdır. İzləyicilərimlə linkləri paylaşmaq çox asan oldu."
        : "The QR code feature is amazing. Sharing links with my followers has never been easier.",
      rating: 5,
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
            {isAz ? "İstifadəçilər Nə Deyir" : "What Users Say"}
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            {isAz
              ? "Minlərlə razı istifadəçimizə qoşulun"
              : "Join thousands of satisfied users"}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card-elevated rounded-2xl p-6"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: item.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>

              <p className="text-foreground text-sm leading-relaxed mb-6">
                "{item.text}"
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center text-sm font-bold text-primary-foreground">
                  {item.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">{item.name}</div>
                  <div className="text-xs text-muted-foreground">{item.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
