import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import ComingSoon from './components/UI/ComingSoon';

const Home = lazy(() => import('./pages/Home/Home'));
const NamesIndex = lazy(() => import('./pages/Names/NamesIndex'));
const NameDetail = lazy(() => import('./pages/Names/NameDetail'));
const HinduNames = lazy(() => import('./pages/Names/HinduNames'));
const Favorites = lazy(() => import('./pages/Names/Favorites'));
const BirthPanchang = lazy(() => import('./pages/Panchang/BirthPanchang'));
const Parenting = lazy(() => import('./pages/Parenting/Parenting'));
const Development = lazy(() => import('./pages/Development/Development'));
const Activities = lazy(() => import('./pages/Activities/Activities'));
const Products = lazy(() => import('./pages/Products/Products'));
const Books = lazy(() => import('./pages/Books/Books'));
const ToolsIndex = lazy(() => import('./pages/Tools/ToolsIndex'));
const NameGenerator = lazy(() => import('./tools/NameGenerator/NameGenerator'));
const NameRoulette = lazy(() => import('./tools/NameRoulette/NameRoulette'));
const NameCompare = lazy(() => import('./tools/NameCompare/NameCompare'));
const About = lazy(() => import('./pages/Legal/About'));
const Privacy = lazy(() => import('./pages/Legal/Privacy'));

function Loading() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '50vh', color: 'var(--color-text-tertiary)' }}>
      <div style={{ width: 36, height: 36, border: '3px solid var(--color-border)', borderTopColor: 'var(--color-accent-primary)', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
    </div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main style={{ flex: 1 }}>
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Home />} />

            {/* Names */}
            <Route path="/names" element={<NamesIndex />} />
            <Route path="/names/search" element={<NamesIndex />} />
            <Route path="/names/hindu" element={<HinduNames />} />
            <Route path="/names/hindu/:deity" element={<HinduNames />} />
            <Route path="/names/india" element={<NamesIndex />} />
            <Route path="/names/sanskrit" element={<NamesIndex />} />
            <Route path="/names/rare" element={<NamesIndex />} />
            <Route path="/names/modern" element={<NamesIndex />} />
            <Route path="/names/short" element={<NamesIndex />} />
            <Route path="/names/nature" element={<NamesIndex />} />
            <Route path="/names/unisex" element={<NamesIndex />} />
            <Route path="/names/meaning/:meaning" element={<NamesIndex />} />
            <Route path="/names/origin/:origin" element={<NamesIndex />} />
            <Route path="/names/culture/:culture" element={<NamesIndex />} />
            <Route path="/names/:nameId" element={<NameDetail />} />
            <Route path="/favorites" element={<Favorites />} />

            {/* Panchang */}
            <Route path="/birth-panchang" element={<BirthPanchang />} />
            <Route path="/birth-panchang/create" element={<BirthPanchang />} />
            <Route path="/rashi" element={<ComingSoon title="Rashi Explorer" />} />
            <Route path="/nakshatra" element={<ComingSoon title="Nakshatra Explorer" />} />

            {/* Parenting */}
            <Route path="/parenting" element={<Parenting />} />
            <Route path="/parenting/:topic" element={<ComingSoon />} />

            {/* Development */}
            <Route path="/development" element={<Development />} />
            <Route path="/development/:stage" element={<ComingSoon />} />

            {/* Activities */}
            <Route path="/activities" element={<Activities />} />
            <Route path="/activities/:category" element={<ComingSoon />} />

            {/* Products */}
            <Route path="/baby-products" element={<Products />} />
            <Route path="/baby-products/:category" element={<ComingSoon />} />

            {/* Books */}
            <Route path="/books" element={<Books />} />
            <Route path="/books/:category" element={<ComingSoon />} />

            {/* Tools */}
            <Route path="/tools" element={<ToolsIndex />} />
            <Route path="/tools/name-generator" element={<NameGenerator />} />
            <Route path="/tools/name-roulette" element={<NameRoulette />} />
            <Route path="/tools/name-compare" element={<NameCompare />} />
            <Route path="/tools/name-quiz" element={<ComingSoon title="Name Quiz" />} />
            <Route path="/tools/sibling-matcher" element={<ComingSoon title="Sibling Matcher" />} />
            <Route path="/tools/baby-checklist" element={<ComingSoon title="Baby Checklist" />} />
            <Route path="/tools/baby-gift-finder" element={<ComingSoon title="Gift Finder" />} />

            {/* Legal */}
            <Route path="/about" element={<About />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/editorial-policy" element={<ComingSoon title="Editorial Policy" />} />
            <Route path="/disclaimer" element={<ComingSoon title="Disclaimer" />} />
            <Route path="/sources" element={<ComingSoon title="Sources" />} />
            <Route path="/contact" element={<ComingSoon title="Contact" />} />
            <Route path="/guides" element={<ComingSoon title="Guides" />} />
            <Route path="/guides/:guide" element={<ComingSoon />} />

            {/* Global names */}
            <Route path="/names/arabic" element={<NamesIndex />} />
            <Route path="/names/japanese" element={<NamesIndex />} />
            <Route path="/names/chinese" element={<NamesIndex />} />
            <Route path="/names/korean" element={<NamesIndex />} />
            <Route path="/names/greek" element={<NamesIndex />} />
            <Route path="/names/latin" element={<NamesIndex />} />
            <Route path="/names/irish" element={<NamesIndex />} />
            <Route path="/names/nordic" element={<NamesIndex />} />
            <Route path="/names/african" element={<NamesIndex />} />
            <Route path="/names/persian" element={<NamesIndex />} />

            <Route path="*" element={<ComingSoon title="Page Not Found" />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
