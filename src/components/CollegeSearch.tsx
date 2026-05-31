import { useState, useMemo } from 'react';
import { colleges } from '../data';
import { College } from '../types';

export default function CollegeSearch() {
  const [maxRank, setMaxRank] = useState<number>(10000);
  const [branch, setBranch] = useState<string>('');

  const filteredColleges = useMemo(() => {
    return colleges.filter(college => {
      const matchesRank = college.closingRank <= maxRank;
      const matchesBranch = college.programName.toLowerCase().includes(branch.toLowerCase());
      const isEligible = college.seatType === 'OPEN' && college.gender === 'Gender-Neutral';
      return matchesRank && matchesBranch && isEligible;
    }).sort((a, b) => a.closingRank - b.closingRank);
  }, [maxRank, branch]);

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">JOSAA College Predictor</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input 
          type="number"
          value={maxRank}
          onChange={(e) => setMaxRank(Number(e.target.value))}
          placeholder="Max CRL Rank"
          className="border p-2 rounded"
          id="max-rank"
        />
        <input 
          type="text"
          value={branch}
          onChange={(e) => setBranch(e.target.value)}
          placeholder="Filter by Branch"
          className="border p-2 rounded"
          id="branch-search"
        />
      </div>

      <table className="w-full border-collapse">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2 text-left">Institute</th>
            <th className="border p-2 text-left">Program</th>
            <th className="border p-2 text-left">Closing Rank</th>
          </tr>
        </thead>
        <tbody>
          {filteredColleges.map((c, i) => (
            <tr key={i} className="border-b">
              <td className="border p-2">{c.institute}</td>
              <td className="border p-2">{c.programName}</td>
              <td className="border p-2">{c.closingRank}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
