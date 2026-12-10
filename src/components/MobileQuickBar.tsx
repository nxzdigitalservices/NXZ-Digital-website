import React from 'react';
import { MessageSquare, Filter, GitCompare, Table2 } from 'lucide-react';
import { useProperties } from '../context/PropertyContext';

interface MobileQuickBarProps {
  onNavigateToHome?: () => void;
  onNavigateToProjectDetails?: () => void;
  isProjectPage?: boolean;
  isProjectDetailsPage?: boolean;
}

export const MobileQuickBar: React.FC<MobileQuickBarProps> = ({
  onNavigateToHome,
  onNavigateToProjectDetails,
  isProjectPage,
  isProjectDetailsPage,
}) => {
  const { comparisonList, setIsCompareModalOpen } = useProperties();

  const handleFilterClick = () => {
    if (isProjectPage && onNavigateToHome) {
      onNavigateToHome();
      setTimeout(() => {
        const el = document.getElementById('properties');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    const el = document.getElementById('properties');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-40 w-full bg-neutral-900/95 backdrop-blur-md border-t border-neutral-800 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] text-white shadow-2xl">
      <div className="flex items-center gap-1.5 w-full max-w-md mx-auto">
        <button
          onClick={handleFilterClick}
          className="flex-1 min-w-0 flex items-center justify-center gap-1 py-2.5 px-2 rounded-lg bg-neutral-800 text-neutral-200 hover:text-white transition-colors cursor-pointer"
        >
          <Filter className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span className="text-[11px] font-semibold truncate">
            {isProjectPage ? 'All Projects' : 'Projects'}
          </span>
        </button>

        <button
          onClick={() => {
            if (onNavigateToProjectDetails) {
              onNavigateToProjectDetails();
            } else {
              window.location.href = '/project-details';
            }
          }}
          className={`flex-1 min-w-0 flex items-center justify-center gap-1 py-2.5 px-2 rounded-lg transition-colors cursor-pointer ${
            isProjectDetailsPage
              ? 'bg-emerald-700 text-white font-bold'
              : 'bg-neutral-800 text-neutral-200 hover:text-white'
          }`}
        >
          <Table2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span className="text-[11px] font-semibold truncate">Details</span>
        </button>

        {comparisonList.length > 0 && (
          <button
            onClick={() => setIsCompareModalOpen(true)}
            className="shrink-0 flex items-center justify-center gap-1 py-2.5 px-2 rounded-lg bg-amber-500 text-neutral-950 font-bold text-[11px] cursor-pointer"
            aria-label="Compare selected properties"
          >
            <GitCompare className="w-3.5 h-3.5 shrink-0" />
            <span>{comparisonList.length}</span>
          </button>
        )}

        <a
          href="https://wa.me/919603155571?text=Hello%2C%20I%20am%20interested%20in%20properties%20in%20Hyderabad."
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-w-0 flex items-center justify-center gap-1 py-2.5 px-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-colors"
        >
          <MessageSquare className="w-3.5 h-3.5 shrink-0" />
          <span className="text-[11px] font-bold truncate">WhatsApp</span>
        </a>
      </div>
    </div>
  );
};
