import React from 'react';

export default function MarqueeBands({ band1, band2 }) {
  return (
    <div aria-hidden="true" className="overflow-hidden py-5 select-none">
      <div className="sk-band" dir="ltr">
        <div className="sk-run">
          {[...band1, ...band1].map((item, idx) => (
            <span key={`b1-${idx}`} dir="auto">
              {item}
            </span>
          ))}
        </div>
      </div>
      <div className="sk-band sk-band2" dir="ltr">
        <div className="sk-run">
          {[...band2, ...band2].map((item, idx) => (
            <span key={`b2-${idx}`} dir="auto">
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
