import React from "react";

const specsData = [
  {
    size: "3-1/2",
    od: "88.9",
    slot: "1.0",
    length: "2.9",
    collapse: ">22",
    weight: "10.2",
    profile: "2.3 × 3.5",
    support: "3.8 mm / 22",
  },
  {
    size: "4-1/2",
    od: "114.3",
    slot: "1.0",
    length: "2.9",
    collapse: ">28",
    weight: "11.5",
    profile: "2.3 × 3.5",
    support: "3.8 mm / 22",
  },
  {
    size: "6-5/8",
    od: "168.3",
    slot: "0.75",
    length: "5.8",
    collapse: ">40",
    weight: "12.8",
    profile: "2.3 × 3.5",
    support: "3.8 mm / 32",
  },
  {
    size: "6-5/8",
    od: "168.3",
    slot: "1.0",
    length: "5.8",
    collapse: ">33",
    weight: "12.8",
    profile: "2.3 × 3.5",
    support: "3.8 mm / 32",
  },
  {
    size: "6-5/8",
    od: "168.3",
    slot: "0.63",
    length: "5.8",
    collapse: ">83",
    weight: "45",
    profile: "3.2 × 6.0",
    support: "6.0 mm / 32",
  },
  {
    size: "8-5/8",
    od: "219.1",
    slot: "1.0",
    length: "5.8",
    collapse: ">34",
    weight: "21.9",
    profile: "2.3 × 3.5",
    support: "3.8 mm / 48",
  },
  {
    size: "8-5/8",
    od: "219.1",
    slot: "1.0",
    length: "5.8",
    collapse: ">50",
    weight: "38.2",
    profile: "3.0 × 5.0",
    support: "4.0 mm / 48",
  },
  {
    size: "8-5/8",
    od: "219.1",
    slot: "1.0",
    length: "5.8",
    collapse: ">60",
    weight: "46",
    profile: "3.2 × 6.0",
    support: "5.0 mm / 48",
  },
  {
    size: "10-3/4",
    od: "273.1",
    slot: "0.75",
    length: "5.8",
    collapse: ">50",
    weight: "32.9",
    profile: "2.3 × 3.5",
    support: "4.9 mm / 55",
  },
  {
    size: "10-3/4",
    od: "273.1",
    slot: "1.0",
    length: "5.8",
    collapse: ">60",
    weight: "39.5",
    profile: "3.0 × 5.0",
    support: "4.9 mm / 55",
  },
  {
    size: "10-3/4",
    od: "273.1",
    slot: "1.0",
    length: "5.8",
    collapse: ">100",
    weight: "48",
    profile: "3.2 × 6.0",
    support: "5.0 mm / 55",
  },
  {
    size: "12-3/4",
    od: "323.9",
    slot: "1.0",
    length: "5.8",
    collapse: ">120",
    weight: "37.2",
    profile: "3.0 × 5.0",
    support: "4.0 mm / 50",
  },
  {
    size: "14",
    od: "355.6",
    slot: "1.0",
    length: "2.9",
    collapse: ">80",
    weight: "37.8",
    profile: "3.0 × 5.0",
    support: "4.0 mm / 59",
  },
];

const SpecificationsTable = () => {
  return (
    <div className="spec-table-container">
      <h3 className="table-title"></h3>
      <div className="table-wrapper">
        <table className="spec-table">
          <thead>
          <tr>
            <th colSpan={8}> Common Specifications of Stainless Steel Wedge Wire Water Well Screens</th>
          </tr>  
            <tr>
              <th>Size (inch)</th>
              <th>O.D. (mm)</th>
              <th>Slot Size (mm)</th>
              <th>Length (m)</th>
              <th>Collapse Strength (Bar)</th>
              <th>Tensile Weight (ton)</th>
              <th>Profile Wire (mm)</th>
              <th>Support Rods (mm)</th>
            </tr>
          </thead>
          <tbody>
            {specsData.map((row, index) => (
              <tr key={index}>
                <td>{row.size}</td>
                <td>{row.od}</td>
                <td>{row.slot}</td>
                <td>{row.length}</td>
                <td>{row.collapse}</td>
                <td>{row.weight}</td>
                <td>{row.profile}</td>
                <td>{row.support}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SpecificationsTable;
