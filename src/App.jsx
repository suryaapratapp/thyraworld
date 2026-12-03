import { Link, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import WhatsAppButton from "./components/WhatsAppButton.jsx";
import CommunityPopup from "./components/CommunityPopup.jsx";
import Seo from "./components/Seo.jsx";
import HomePage from "./pages/HomePage.jsx";
import ProductsPage from "./pages/ProductsPage.jsx";
import ProductDetailPage from "./pages/ProductDetailPage.jsx";
import GiftingPage from "./pages/GiftingPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import { PrivacyPolicyPage, RefundPolicyPage } from "./pages/PolicyPage.jsx";

/**
 * Scroll restoration only — every page now declares its own <Seo /> so titles,
 * descriptions, canonicals and structured data live next to the content they
 * describe instead of in a lookup table here.
 */
function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    // Deep links into the contact form carry router state and scroll
    // themselves to the form — don't yank the page back to the top.
    const isDeepLink = Boolean(location.state?.enquiryType || location.state?.message);
    if (!isDeepLink) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location.pathname, location.state]);

  return null;
}

function NotFoundPage() {
  return (
    <section className="section-padding">
      <Seo
        title="Page not found | Thyra World"
        description="This page doesn't exist. Browse our handmade crochet bags and accessories instead."
        path="/404"
        noindex
      />
      <div className="shell">
        <div className="card mx-auto max-w-xl p-10 text-center">
          <p className="text-display-lg font-bold text-candy-block">404</p>
          <h1 className="mt-3 text-2xl font-bold text-ink-900">
            This page doesn&apos;t exist
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-ink-500">
            It may have moved or been removed. Everything we make is over on the
            products page.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/products"
              className="inline-flex items-center justify-center rounded-full bg-candy-gradient px-5 py-3 text-sm font-bold text-white shadow-pink transition ease-smooth hover:-translate-y-0.5"
            >
              Browse products
            </Link>
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-full border border-ink-200 bg-white px-5 py-3 text-sm font-bold text-ink-900 transition hover:border-candy-pink hover:text-candy-pink"
            >
              Back home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-canvas text-ink-900">
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:productId" element={<ProductDetailPage />} />
          <Route path="/gifting" element={<GiftingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPolicyPage />} />
          <Route path="/refund-policy" element={<RefundPolicyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
      <CommunityPopup />
    </div>
  );
}
