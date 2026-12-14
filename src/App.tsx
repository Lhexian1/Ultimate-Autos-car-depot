import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { DealershipProvider } from './context/DealershipContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { PageTransition } from './components/navigation/PageTransition';
import { HomePage } from './pages/HomePage';
import { VehiclesPage } from './pages/VehiclesPage';
import { VehicleDetailsPage } from './pages/VehicleDetailsPage';
import { ComparePage } from './pages/ComparePage';
import { WishlistPage } from './pages/WishlistPage';
import { AboutPage } from './pages/AboutPage';
import { WhyChooseUsPage } from './pages/WhyChooseUsPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { FaqPage } from './pages/FaqPage';
import { RequestVehiclePage } from './pages/RequestVehiclePage';
import { ContactPage } from './pages/ContactPage';
import { FinancingPage } from './pages/FinancingPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { AdminPage } from './pages/AdminPage';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <PageTransition>
      <Routes location={location}>
        <Route path="/" element={<HomePage />} />
        <Route path="/vehicles" element={<VehiclesPage />} />
        <Route
          path="/foreign-used"
          element={
            <VehiclesPage
              presetCondition="Foreign Used"
              pageTitle="Foreign Used Cars"
              pageSubtitle="Explore foreign used vehicles available through Ultimate Autos NG in Lagos."
              seoTitle="Foreign Used Cars in Lagos | Ultimate Autos NG"
              seoDescription="Browse quality foreign used (Tokunbo) cars in Lagos, Nigeria at Ultimate Autos NG."
            />
          }
        />
        <Route
          path="/locally-used"
          element={
            <VehiclesPage
              presetCondition="Locally Used"
              pageTitle="Locally Used Cars"
              pageSubtitle="Explore locally used cars selected for practical everyday driving across Nigeria."
              seoTitle="Locally Used Cars in Lagos | Ultimate Autos NG"
              seoDescription="Browse locally used vehicles in Lagos, Nigeria at Ultimate Autos NG."
            />
          }
        />
        <Route
          path="/suvs"
          element={
            <VehiclesPage
              presetBodyType="SUV"
              pageTitle="SUVs for Sale"
              pageSubtitle="Spacious foreign and locally used SUVs ready for city and highway travel."
              seoTitle="SUVs for Sale in Lagos | Ultimate Autos NG"
              seoDescription="Explore foreign used and locally used SUVs in Lagos at Ultimate Autos NG."
            />
          }
        />
        <Route
          path="/sedans"
          element={
            <VehiclesPage
              presetBodyType="Sedan"
              pageTitle="Sedans"
              pageSubtitle="Refined executive and performance sedans from Lexus, BMW, Mercedes-Benz, Toyota, and Acura."
              seoTitle="Sedans in Lagos | Ultimate Autos NG"
              seoDescription="Browse brand new, foreign used, and locally used sedans in Lagos, Nigeria at Ultimate Autos NG."
            />
          }
        />
        <Route
          path="/luxury"
          element={
            <VehiclesPage
              presetBodyType="Luxury"
              pageTitle="Luxury Vehicles"
              pageSubtitle="Executive cabins, flagship trims, and performance-oriented models."
              seoTitle="Luxury Cars in Nigeria | Ultimate Autos NG"
              seoDescription="Discover luxury vehicles in Lagos, Nigeria through Ultimate Autos NG."
            />
          }
        />
        <Route path="/vehicles/:id" element={<VehicleDetailsPage />} />
        <Route path="/compare" element={<ComparePage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/why-choose-us" element={<WhyChooseUsPage />} />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/request-vehicle" element={<RequestVehiclePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/financing" element={<FinancingPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </PageTransition>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <DealershipProvider>
        <BrowserRouter>
          <Layout>
            <AnimatedRoutes />
          </Layout>
        </BrowserRouter>
      </DealershipProvider>
    </ErrorBoundary>
  );
}
