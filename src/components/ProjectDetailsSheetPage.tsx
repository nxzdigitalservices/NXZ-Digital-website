import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Search,
  Table2,
  X,
} from 'lucide-react';
import { useProperties } from '../context/PropertyContext';
import { Property } from '../types/property';

interface ProjectDetailsSheetPageProps {
  onBackToHome: () => void;
  onNavigateToProject: (slug: string) => void;
}

const PREFERRED_CATEGORY_ORDER = ['Apartment', 'Villas', 'Plots', 'Commercial'];

export const ProjectDetailsSheetPage: React.FC<ProjectDetailsSheetPageProps> = ({
  onBackToHome,
  onNavigateToProject,
}) => {
  const { properties } = useProperties();
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Derive categories dynamically so any newly uploaded project category appears automatically
  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of properties) {
      const cat = (p.propertyType || 'Other').trim();
      counts.set(cat, (counts.get(cat) || 0) + 1);
    }

    const sorted = Array.from(counts.keys()).sort((a, b) => {
      const idxA = PREFERRED_CATEGORY_ORDER.indexOf(a);
      const idxB = PREFERRED_CATEGORY_ORDER.indexOf(b);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return a.localeCompare(b);
    });

    return sorted.map((name) => ({
      name,
      count: counts.get(name) || 0,
    }));
  }, [properties]);

  // Filter projects by search query
  const matchingProperties = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return properties;
    return properties.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.developerName.toLowerCase().includes(q) ||
        (p.avgPricePerSqFt || '').toLowerCase().includes(q) ||
        (p.boxPrice || '').toLowerCase().includes(q) ||
        (p.areaRange || '').toLowerCase().includes(q) ||
        (p.carpetAreaRange || '').toLowerCase().includes(q) ||
        p.propertyType.toLowerCase().includes(q)
    );
  }, [properties, searchQuery]);

  // Group filtered properties into ordered category sheets
  const groupedSheets = useMemo(() => {
    const groups = new Map<string, Property[]>();
    for (const p of matchingProperties) {
      const cat = (p.propertyType || 'Other').trim();
      if (selectedCategory !== 'ALL' && cat !== selectedCategory) continue;
      if (!groups.has(cat)) groups.set(cat, []);
      groups.get(cat)!.push(p);
    }

    const orderedKeys = Array.from(groups.keys()).sort((a, b) => {
      const idxA = PREFERRED_CATEGORY_ORDER.indexOf(a);
      const idxB = PREFERRED_CATEGORY_ORDER.indexOf(b);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return a.localeCompare(b);
    });

    return orderedKeys.map((cat) => ({
      category: cat,
      rows: groups.get(cat) || [],
    }));
  }, [matchingProperties, selectedCategory]);

  const totalVisibleCount = useMemo(
    () => groupedSheets.reduce((acc, g) => acc + g.rows.length, 0),
    [groupedSheets]
  );

  return (
    <div className="w-full min-h-screen bg-neutral-50 text-neutral-900">
      {/* Sticky Contextual Sub-Header */}
      <div className="bg-white border-b border-neutral-200 sticky top-16 sm:top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-neutral-500">
            <button
              onClick={onBackToHome}
              className="inline-flex items-center gap-1.5 font-semibold text-neutral-800 hover:text-amber-700 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Projects</span>
            </button>
            <span aria-hidden="true" className="text-neutral-300">/</span>
            <span className="font-bold text-neutral-900">Project Details</span>
          </div>

          <div className="text-xs text-neutral-500 tabular-nums">
            Showing <span className="font-bold text-neutral-900">{totalVisibleCount}</span> of{' '}
            <span className="font-semibold text-neutral-700">{properties.length}</span> projects
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6">
        {/* Page Header + Search */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-neutral-200">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <Table2 className="w-4 h-4 shrink-0" />
              <span>Master Project Directory · Live Catalog</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-neutral-950 tracking-tight">
              Project Details Sheet
            </h1>
            <p className="text-xs sm:text-sm text-neutral-600 max-w-2xl">
              Compare every Hyderabad development in a structured spreadsheet view grouped by category. Every newly added project syncs here automatically.
            </p>
          </div>

          {/* Search Filter */}
          <div className="w-full md:w-80 relative">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search project, area, price, location..."
              aria-label="Search projects in sheet"
              className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm bg-white border border-neutral-300 rounded-lg text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-emerald-600/20 focus:border-emerald-600 transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Categories Bar ON TOP (Spreadsheet Sheet Tabs) */}
        <div className="bg-white border border-neutral-200 rounded-xl p-2 sm:p-2.5">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            <button
              onClick={() => setSelectedCategory('ALL')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer tabular-nums ${
                selectedCategory === 'ALL'
                  ? 'bg-emerald-700 text-white shadow-xs'
                  : 'text-neutral-700 hover:bg-neutral-100'
              }`}
            >
              All Categories ({properties.length})
            </button>

            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer tabular-nums ${
                  selectedCategory === cat.name
                    ? 'bg-emerald-700 text-white shadow-xs'
                    : 'text-neutral-700 hover:bg-neutral-100'
                }`}
              >
                {cat.name} ({cat.count})
              </button>
            ))}
          </div>
        </div>

        {/* Red Pricing Disclaimer Notice */}
        <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-2.5 text-xs sm:text-sm font-semibold text-red-600">
          Note: Prices may vary. Contact our agent to know the real price and current availability.
        </div>

        {/* Google Sheets View Separated by Category */}
        {groupedSheets.length > 0 ? (
          <div className="space-y-8">
            {groupedSheets.map(({ category, rows }) => (
              <section
                key={category}
                className="bg-white border border-neutral-300 rounded-lg overflow-hidden shadow-2xs"
              >
                {/* Sheet Category Title Bar */}
                <div className="bg-emerald-800 text-white px-4 py-2.5 flex items-center justify-between gap-4 border-b border-emerald-900">
                  <div className="flex items-center gap-2 min-w-0">
                    <Table2 className="w-4 h-4 text-emerald-200 shrink-0" />
                    <h2 className="font-display text-sm sm:text-base font-bold tracking-tight truncate">
                      {category}
                    </h2>
                  </div>
                  <span className="text-xs font-medium text-emerald-100 tabular-nums whitespace-nowrap shrink-0">
                    {rows.length} {rows.length === 1 ? 'Row' : 'Rows'}
                  </span>
                </div>

                {/* Desktop & Tablet: True Google Sheets Grid */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs sm:text-[13px]">
                    <thead>
                      {/* Spreadsheet Column Letters Reference Row */}
                      <tr className="bg-neutral-100 text-[11px] font-mono text-neutral-500 border-b border-neutral-300 select-none">
                        <th className="w-12 px-2 py-1 text-center border-r border-neutral-300 font-medium bg-neutral-200/70">
                          &nbsp;
                        </th>
                        <th className="px-3 py-1 border-r border-neutral-300 font-medium text-center">
                          A
                        </th>
                        <th className="px-3 py-1 border-r border-neutral-300 font-medium text-center">
                          B
                        </th>
                        <th className="px-3 py-1 border-r border-neutral-300 font-medium text-center">
                          C
                        </th>
                        <th className="px-3 py-1 border-r border-neutral-300 font-medium text-center">
                          D
                        </th>
                        <th className="px-3 py-1 border-r border-neutral-300 font-medium text-center">
                          E
                        </th>
                        <th className="px-3 py-1 font-medium text-center">
                          F
                        </th>
                      </tr>
                      {/* Exact Requested Column Names */}
                      <tr className="bg-neutral-50 text-neutral-800 font-bold border-b-2 border-neutral-300">
                        <th className="w-12 px-2 py-2.5 text-center border-r border-neutral-300 bg-neutral-100 text-neutral-500 font-mono text-[11px]">
                          #
                        </th>
                        <th className="px-3.5 py-2.5 border-r border-neutral-300 min-w-[220px]">
                          Project Name
                        </th>
                        <th className="px-3.5 py-2.5 border-r border-neutral-300 min-w-[200px]">
                          Pricing (Average Price)
                        </th>
                        <th className="px-3.5 py-2.5 border-r border-neutral-300 min-w-[175px]">
                          Box Price
                        </th>
                        <th className="px-3.5 py-2.5 border-r border-neutral-300 min-w-[175px]">
                          Area (Sq.ft)
                        </th>
                        <th className="px-3.5 py-2.5 border-r border-neutral-300 min-w-[175px]">
                          Carpet Area
                        </th>
                        <th className="px-3.5 py-2.5 text-center min-w-[140px]">
                          Project Page Link
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-200 tabular-nums">
                      {rows.map((project, idx) => (
                        <tr
                          key={project.id}
                          className={`transition-colors hover:bg-emerald-50/50 ${
                            idx % 2 === 1 ? 'bg-neutral-50/60' : 'bg-white'
                          }`}
                        >
                          {/* Row Number Cell */}
                          <td className="px-2 py-2.5 text-center font-mono text-[11px] text-neutral-500 bg-neutral-100/80 border-r border-neutral-300 select-none">
                            {idx + 1}
                          </td>

                          {/* Project Name */}
                          <td className="px-3.5 py-2.5 border-r border-neutral-200 align-middle">
                            <div className="font-semibold text-neutral-900 leading-snug">
                              {project.name}
                            </div>
                            <div className="text-[11px] text-neutral-500 mt-0.5">
                              {project.developerName} · {project.location}
                            </div>
                          </td>

                          {/* Pricing (Average Price) */}
                          <td className="px-3.5 py-2.5 border-r border-neutral-200 text-neutral-800 font-medium align-middle">
                            {project.avgPricePerSqFt || project.startingPrice || 'Price on Request'}
                          </td>

                          {/* Box Price (kept blank when unavailable) */}
                          <td className="px-3.5 py-2.5 border-r border-neutral-200 text-neutral-900 font-semibold align-middle">
                            {project.boxPrice || ''}
                          </td>

                          {/* Area (Sq.ft) */}
                          <td className="px-3.5 py-2.5 border-r border-neutral-200 text-neutral-800 align-middle">
                            {project.areaRange || 'Not available'}
                          </td>

                          {/* Carpet Area */}
                          <td className="px-3.5 py-2.5 border-r border-neutral-200 text-neutral-700 align-middle">
                            {project.carpetAreaRange || 'Varies by unit plan'}
                          </td>

                          {/* Project Page Link ("Know More" button) */}
                          <td className="px-3.5 py-2.5 text-center align-middle">
                            <a
                              href={`/${project.slug}`}
                              onClick={(e) => {
                                e.preventDefault();
                                onNavigateToProject(project.slug);
                              }}
                              className="inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-md bg-neutral-900 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                            >
                              <span>Know More</span>
                              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile (< md): Clean Responsive Sheet Cards */}
                <div className="md:hidden divide-y divide-neutral-300 tabular-nums">
                  {rows.map((project, idx) => (
                    <div key={project.id} className="p-4 bg-white space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="text-[11px] font-mono font-medium text-neutral-500">
                            {idx + 1}
                          </div>
                          <h3 className="font-display text-sm font-bold text-neutral-950 leading-snug">
                            {project.name}
                          </h3>
                          <div className="text-[11px] text-neutral-500">
                            {project.developerName}
                          </div>
                        </div>

                        <a
                          href={`/${project.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigateToProject(project.slug);
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-neutral-900 hover:bg-emerald-700 text-white text-xs font-semibold whitespace-nowrap shrink-0"
                        >
                          <span>Know More</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>

                      <div className="grid grid-cols-1 border border-neutral-200 rounded-md divide-y divide-neutral-200 text-xs bg-neutral-50/70">
                        <div className="flex justify-between gap-3 px-3 py-2">
                          <span className="text-neutral-500 font-medium shrink-0">
                            Pricing (Average Price)
                          </span>
                          <span className="font-semibold text-neutral-900 text-right">
                            {project.avgPricePerSqFt || project.startingPrice || 'Price on Request'}
                          </span>
                        </div>
                        <div className="flex justify-between gap-3 px-3 py-2">
                          <span className="text-neutral-500 font-medium shrink-0">
                            Box Price
                          </span>
                          <span className="font-semibold text-neutral-900 text-right">
                            {project.boxPrice || ''}
                          </span>
                        </div>
                        <div className="flex justify-between gap-3 px-3 py-2">
                          <span className="text-neutral-500 font-medium shrink-0">
                            Area (Sq.ft)
                          </span>
                          <span className="font-medium text-neutral-800 text-right">
                            {project.areaRange || 'Not available'}
                          </span>
                        </div>
                        <div className="flex justify-between gap-3 px-3 py-2">
                          <span className="text-neutral-500 font-medium shrink-0">
                            Carpet Area
                          </span>
                          <span className="text-neutral-700 text-right">
                            {project.carpetAreaRange || 'Varies by unit plan'}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-neutral-200 rounded-xl p-10 text-center space-y-3">
            <h3 className="font-display text-base font-bold text-neutral-900">
              No projects match your search
            </h3>
            <p className="text-xs text-neutral-500 max-w-md mx-auto">
              Try clearing your search filter or selecting All Categories to view all {properties.length} developments.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('ALL');
              }}
              className="px-4 py-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-semibold cursor-pointer"
            >
              Reset Sheet Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
