"use client";
import React, { useState, useEffect } from "react";
import CodeFilter from "./CodeFilter";
import { FaKey, FaUser, FaCheckCircle, FaTimesCircle, FaClock } from "react-icons/fa";

const AccessCodeTable = ({ accessCodes }) => {
  const [filteredAccessCodes, setFilteredAccessCodes] = useState([]);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    if (!filter) {
      // If no filter is applied, show all codes
      setFilteredAccessCodes(accessCodes);
    } else {
      // Filter based on the selected status
      const filtered = accessCodes.map((accessCode) => {
        const filteredCodes = accessCode.codes.filter(
          (code) => code.status.toLowerCase() === filter.toLowerCase()
        );
        return { ...accessCode, codes: filteredCodes };
      });
      setFilteredAccessCodes(filtered);
    }
  }, [filter, accessCodes]);

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
  };

  const getStatusIcon = (status) => {
    switch (status.toLowerCase()) {
      case 'active':
        return <FaCheckCircle className="w-4 h-4 text-green-600" />;
      case 'used':
        return <FaTimesCircle className="w-4 h-4 text-red-600" />;
      case 'expired':
        return <FaClock className="w-4 h-4 text-yellow-600" />;
      default:
        return <FaKey className="w-4 h-4 text-gray-600" />;
    }
  };

  const getStatusBadge = (status) => {
    switch (status.toLowerCase()) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'used':
        return 'bg-red-100 text-red-800';
      case 'expired':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-4">
      {/* Filter Section */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <FaKey className="w-4 h-4 text-purple-600" />
          <h3 className="text-base font-semibold text-gray-900">Access Code Management</h3>
        </div>
        <CodeFilter filter={filter} onFilterChange={handleFilterChange} />
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden border border-purple-100">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-purple-600 to-purple-700 text-white">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold">Access Code</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Status</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Assigned Student</th>
                <th className="px-4 py-3 text-left text-sm font-semibold">Usage Count</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredAccessCodes.length > 0 ? (
                filteredAccessCodes.map((accessCode) =>
                  accessCode.codes.map((code) => (
                    <tr key={code._id} className="hover:bg-gray-50 transition-colors duration-200">
                      <td className="px-4 py-3">
                        <div className="flex items-center space-x-2">
                          <FaKey className="w-4 h-4 text-purple-600" />
                          <span className="font-mono text-sm font-medium text-gray-900">
                            {code.code}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(code.status)}
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getStatusBadge(code.status)}`}>
                            {code.status}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center space-x-2">
                          <FaUser className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-900">
                            {code.assignedTo ? code.assignedTo.name : "Not Assigned"}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {code.usageCount || 0}
                        </span>
                      </td>
                    </tr>
                  ))
                )
              ) : (
                <tr>
                  <td colSpan="4" className="px-4 py-8 text-center">
                    <div className="text-gray-500">
                      <FaKey className="mx-auto h-10 w-10 text-gray-400 mb-3" />
                      <p className="text-base font-medium">No access codes found</p>
                      <p className="text-sm">Access codes will appear here once generated</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary Stats */}
      {filteredAccessCodes.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="bg-green-50 border border-green-200 rounded-lg p-3">
            <div className="flex items-center space-x-2">
              <FaCheckCircle className="w-4 h-4 text-green-600" />
              <div>
                <p className="text-xs font-medium text-green-800">Active Codes</p>
                <p className="text-base font-semibold text-green-900">
                  {filteredAccessCodes.reduce((total, accessCode) => 
                    total + accessCode.codes.filter(code => code.status.toLowerCase() === 'active').length, 0
                  )}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-red-50 border border-red-200 rounded-lg p-3">
            <div className="flex items-center space-x-2">
              <FaTimesCircle className="w-4 h-4 text-red-600" />
              <div>
                <p className="text-xs font-medium text-red-800">Used Codes</p>
                <p className="text-base font-semibold text-red-900">
                  {filteredAccessCodes.reduce((total, accessCode) => 
                    total + accessCode.codes.filter(code => code.status.toLowerCase() === 'used').length, 0
                  )}
                </p>
              </div>
            </div>
          </div>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
            <div className="flex items-center space-x-2">
              <FaClock className="w-4 h-4 text-yellow-600" />
              <div>
                <p className="text-xs font-medium text-yellow-800">Total Codes</p>
                <p className="text-base font-semibold text-yellow-900">
                  {filteredAccessCodes.reduce((total, accessCode) => total + accessCode.codes.length, 0)}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccessCodeTable;
