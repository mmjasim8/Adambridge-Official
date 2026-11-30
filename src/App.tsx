import {useEffect, useState} from 'react';
import Navbar, {type ActivePage} from './components/Navbar';
import HeroSection from './components/HeroSection';
import WelcomeSection from './components/WelcomeSection';
import BrandsSection from './components/BrandsSection';
import ServicesSection from './components/ServicesSection';
import CapabilitiesSection from './components/CapabilitiesSection';
import PortfolioSection from './components/PortfolioSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import NewsPage from './components/NewsPage';
import NewsDetailPage from './components/NewsDetailPage';
import CareerPage from './components/CareerPage';
import CareerApplyPage from './components/CareerApplyPage';
import AdminPage from './components/AdminPage';
import CompanyProfilePage from './components/CompanyProfilePage';
import AppStorePage from './components/AppStorePage';
import AppDetailPage from './components/AppDetailPage';

function detectInitialPage(): ActivePage {
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  if (path === '/company-profile' || hash === '#company-profile') {
    return 'company-profile';
  }
  if (path === '/app-store/app' || hash === '#app-detail') {
    return 'app-detail';
  }
  if (path === '/app-store' || hash === '#app-store') return 'app-store';
  if (path === '/news/article' || hash === '#news-detail') {
    return 'news-detail';
  }
  if (path === '/news' || hash === '#news') return 'news';
  if (path === '/career/apply' || hash === '#career-apply') {
    return 'career-apply';
  }
  if (path === '/career' || hash === '#career') return 'career';
  if (path === '/admin' || hash === '#admin') return 'admin';
  return 'home';
}

function detectInitialApplyJobId(): string {
  const params = new URLSearchParams(window.location.search);
  return params.get('job') ?? '';
}

function detectInitialAppId(): string {
  const params = new URLSearchParams(window.location.search);
  return params.get('id') ?? '';
}

function detectInitialNewsId(): string {
  const params = new URLSearchParams(window.location.search);
  return params.get('id') ?? '';
}

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>(detectInitialPage);
  const [selectedApplyJobId, setSelectedApplyJobId] = useState<string>(
    detectInitialApplyJobId,
  );
  const [selectedAppId, setSelectedAppId] =
    useState<string>(detectInitialAppId);
  const [selectedNewsId, setSelectedNewsId] =
    useState<string>(detectInitialNewsId);

  useEffect(() => {
    const syncFromLocation = () => {
      setActivePage(detectInitialPage());
      setSelectedApplyJobId(detectInitialApplyJobId());
      setSelectedAppId(detectInitialAppId());
      setSelectedNewsId(detectInitialNewsId());
    };
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  const handleNavigatePage = (page: ActivePage) => {
    setActivePage(page);
    const targetPath =
      page === 'home'
        ? '/'
        : page === 'career-apply'
          ? '/career/apply'
          : page === 'app-detail'
            ? '/app-store/app'
            : page === 'news-detail'
              ? '/news/article'
              : `/${page}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleApplyJob = (jobId: string) => {
    setSelectedApplyJobId(jobId);
    setActivePage('career-apply');
    const targetUrl = `/career/apply?job=${encodeURIComponent(jobId)}`;
    window.history.pushState(null, '', targetUrl);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleOpenAppDetail = (appId: string) => {
    setSelectedAppId(appId);
    setActivePage('app-detail');
    const targetUrl = `/app-store/app?id=${encodeURIComponent(appId)}`;
    window.history.pushState(null, '', targetUrl);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleOpenNewsDetail = (articleId: string) => {
    setSelectedNewsId(articleId);
    setActivePage('news-detail');
    const targetUrl = `/news/article?id=${encodeURIComponent(articleId)}`;
    window.history.pushState(null, '', targetUrl);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleNavigateSection = (sectionId: string) => {
    if (activePage !== 'home') {
      setActivePage('home');
      window.history.pushState(null, '', `/#${sectionId}`);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({behavior: 'smooth', block: 'start'});
        } else {
          window.scrollTo({top: 0, behavior: 'smooth'});
        }
      }, 60);
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <Navbar
        activePage={activePage}
        onNavigateSection={handleNavigateSection}
        onNavigatePage={handleNavigatePage}
      />
      <main className="flex-1">
        {activePage === 'company-profile' ? (
          <CompanyProfilePage
            onBackHome={() => handleNavigatePage('home')}
            onNavigateSection={handleNavigateSection}
            onNavigateCareer={() => handleNavigatePage('career')}
          />
        ) : activePage === 'app-store' ? (
          <AppStorePage
            onBackHome={() => handleNavigatePage('home')}
            onContactTeam={() => handleNavigateSection('contact')}
            onOpenAppDetail={handleOpenAppDetail}
          />
        ) : activePage === 'app-detail' ? (
          <AppDetailPage
            appId={selectedAppId}
            onBackToAppStore={() => handleNavigatePage('app-store')}
          />
        ) : activePage === 'news' ? (
          <NewsPage
            onBackHome={() => handleNavigatePage('home')}
            onOpenAdmin={() => handleNavigatePage('admin')}
            onOpenArticle={handleOpenNewsDetail}
          />
        ) : activePage === 'news-detail' ? (
          <NewsDetailPage
            articleId={selectedNewsId}
            onBackToNews={() => handleNavigatePage('news')}
            onOpenArticle={handleOpenNewsDetail}
            onOpenAdmin={() => handleNavigatePage('admin')}
          />
        ) : activePage === 'career-apply' ? (
          <CareerApplyPage
            initialJobId={selectedApplyJobId}
            onBackCareer={() => handleNavigatePage('career')}
          />
        ) : activePage === 'career' ? (
          <CareerPage
            onBackHome={() => handleNavigatePage('home')}
            onApplyJob={handleApplyJob}
          />
        ) : activePage === 'admin' ? (
          <AdminPage
            onBackHome={() => handleNavigatePage('home')}
            onOpenNews={() => handleNavigatePage('news')}
            onOpenCareer={() => handleNavigatePage('career')}
            onOpenAppStore={() => handleNavigatePage('app-store')}
          />
        ) : (
          <>
            <HeroSection onNavigate={handleNavigateSection} />
            <WelcomeSection onNavigate={handleNavigateSection} />
            <BrandsSection />
            <ServicesSection />
            <CapabilitiesSection onNavigate={handleNavigateSection} />
            <PortfolioSection onNavigate={handleNavigateSection} />
            <TestimonialsSection />
            <ContactSection />
          </>
        )}
      </main>
      <Footer
        activePage={activePage}
        onNavigateSection={handleNavigateSection}
        onNavigatePage={handleNavigatePage}
      />
    </div>
  );
}
