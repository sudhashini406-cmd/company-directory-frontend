import React, { useState } from 'react';

const FilterControls = ({ onFilterChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    onFilterChange({ searchTerm: e.target.value, selectedIndustry, selectedLocation });
  };

  const handleIndustryChange = (e) => {
    setSelectedIndustry(e.target.value);
    onFilterChange({ searchTerm, selectedIndustry: e.target.value, selectedLocation });
  };

  const handleLocationChange = (e) => {
    setSelectedLocation(e.target.value);
    onFilterChange({ searchTerm, selectedIndustry, selectedLocation: e.target.value });
  };

  return (
    <div className="flex flex-col md:flex-row gap-4 p-4 bg-gray-100 rounded-lg mt-3">
      <input
        type="text"
        placeholder="Search company name"
        value={searchTerm}
        onChange={handleSearch}
        className="flex-1 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <select
        value={selectedIndustry}
        onChange={handleIndustryChange}
        className="p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All Industries</option>
        <option value="Technology">Technology</option>
        <option value="Healthcare">Healthcare</option>
        <option value="Renewable Energy">Renewable Energy</option>
        <option value="Finance">Finance</option>
        <option value="Retail">Retail</option>
      </select>
      <select
        value={selectedLocation}
        onChange={handleLocationChange}
        className="p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">All Locations</option>
        <option value="San Francisco, CA">San Francisco, CA</option>
        <option value="New York, NY">New York, NY</option>
        <option value="Austin, TX">Austin, TX</option>
        <option value="Chicago, IL">Chicago, IL</option>
      </select>
    </div>
  );
};

export default FilterControls;