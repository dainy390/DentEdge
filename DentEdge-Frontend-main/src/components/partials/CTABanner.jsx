import React from 'react'

const CTABanner = () => {
  return (
    <div className="w-full bg-green text-white overflow-hidden">
      {" "}
      <div className="whitespace-nowrap animate-marquee py-3 font-semibold text-lg">
        {" "}
        📞 Need an appointment or consultation? Call us at{" "}
        <strong className="mx-2">7840048855</strong> or{" "}
        <strong className="mx-2">9968763181</strong>{" "}
        &nbsp;&nbsp;&nbsp;•&nbsp;&nbsp;&nbsp; 📞 Need an appointment or
        consultation? Call us at <strong className="mx-2"> 7840048855 </strong>{" "}
        or <strong className="mx-2">9968763181</strong>{" "}
      </div>{" "}
    </div>
  );
}

export default CTABanner