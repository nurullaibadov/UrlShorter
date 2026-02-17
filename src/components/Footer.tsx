import { Link2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "react-router-dom";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
                <Link2 className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="text-lg font-display font-bold text-foreground">
                Url<span className="gradient-text">Shorter</span>Az
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">{t("footerDesc")}</p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">{t("product")}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/#features" className="hover:text-foreground transition-colors">{t("features")}</Link></li>
              <li><Link to="/dashboard" className="hover:text-foreground transition-colors">{t("dashboard")}</Link></li>
              <li><Link to="/#features" className="hover:text-foreground transition-colors">{t("featureApi")}</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">{t("company")}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">{t("about")}</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">{t("blog")}</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">{t("careers")}</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">{t("contact")}</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">{t("legal")}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-foreground transition-colors">{t("privacy")}</a></li>
              <li><a href="#" className="hover:text-foreground transition-colors">{t("terms")}</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} UrlShorterAz. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
