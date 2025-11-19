import React from 'react';

const CompanyTable = ({ companies, loading, error }) => {
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-80 p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        <span className="ml-2">Loading companies...</span>
      </div>
    );
  }

  if (error) {
    return <div className="flex justify-center items-center min-h-80 p-4 text-red-500">Error: {error}</div>;
  }

  if (companies.length === 0) {
    return <div className="flex justify-center items-center min-h-80 p-4 text-gray-500">No companies found.</div>;
  }

  return (
    <div className="max-h-80 overflow-y-auto shadow-md rounded mt-8">
      <table className="min-w-full bg-white">
        <thead className="sticky top-0 bg-gray-200 z-10">
          <tr>
            <th className="px-4 py-2 text-left">Name</th>
            <th className="px-4 py-2 text-left">Location</th>
            <th className="px-4 py-2 text-left">Industry</th>
            <th className="px-4 py-2 text-left">Employees</th>
            <th className="px-4 py-2 text-left">Revenue</th>
          </tr>
        </thead>
        <tbody>
          {companies.map((company) => (
            <tr key={company.id} className="border-t hover:bg-gray-50 transition-colors">
              <td className="px-4 py-2 font-medium">{company.name}</td>
              <td className="px-4 py-2">{company.location}</td>
              <td className="px-4 py-2">{company.industry}</td>
              <td className="px-4 py-2">{company.employeeCount.toLocaleString()}</td>
              <td className="px-4 py-2">{company.revenue}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CompanyTable;