import { createRoot } from "react-dom/client";
import PortfolioCarousel from "@/components/ui/portfolio-carousel";
import "./index.css";

const el = document.getElementById("portfolio-carousel-root");
if (el) {
  createRoot(el).render(<PortfolioCarousel />);
}
