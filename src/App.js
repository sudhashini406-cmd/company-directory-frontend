import React, { useState, useEffect } from 'react';

import CompanyTable from './components/CompanyTable';
import Pagination from './components/Pagination';
import companiesData from './data/companies.json';
import FilterControls from './components/FilteredControls';

function App() {
  const [companies, setCompanies] = useState([]);
  const [filteredCompanies, setFilteredCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({ searchTerm: '', selectedIndustry: '', selectedLocation: '' });
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10); 

  useEffect(() => {
    // Mock API fetch
    const fetchData = async () => {
      try {
        setLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setCompanies(companiesData);
        setFilteredCompanies(companiesData);
      } catch (err) {
        setError('Failed to load data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    let filtered = [...companies];

    if (filters.searchTerm) {
      filtered = filtered.filter((company) =>
        company.name.toLowerCase().includes(filters.searchTerm.toLowerCase())
      );
    }

    if (filters.selectedIndustry) {
      filtered = filtered.filter((company) => company.industry === filters.selectedIndustry);
    }

    if (filters.selectedLocation) {
      filtered = filtered.filter((company) => company.location === filters.selectedLocation);
    }

    setFilteredCompanies(filtered);
    setCurrentPage(1); 
  }, [companies, filters]);

  const totalPages = Math.ceil(filteredCompanies.length / itemsPerPage);
  const paginatedCompanies = filteredCompanies.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleItemsPerPageChange = (newSize) => {
    setItemsPerPage(newSize);
    setCurrentPage(1); 
  };

  return (
    <div className="flex flex-col min-h-screen w-full">
      <div className="p-4 flex-1 overflow-y-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">Company Directory</h1>
        <FilterControls onFilterChange={handleFilterChange} />
        <CompanyTable companies={paginatedCompanies} loading={loading} error={error} />
      </div>
      <div className="p-4 border-t bg-white sticky bottom-0 z-10">
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          itemsPerPage={itemsPerPage}
          onItemsPerPageChange={handleItemsPerPageChange}
          totalRecords={filteredCompanies.length}
        />
      </div>
    </div>
  );
}

export default App;