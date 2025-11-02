import React from "react";

function Step1() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col">
        <input
          type="text"
          className="h-14 border border-[#6e6e73] rounded-lg px-3 py-2 bg-transparent placeholder-[#6e6e73]"
          placeholder="First Name"
        />
      </div>
      <div className="flex flex-col">
        <input
          type="text"
          className="h-14 border border-[#6e6e73] rounded-lg px-3 py-2 bg-transparent placeholder-[#6e6e73]"
          placeholder="Last Name"
        />
      </div>

      <div className="flex flex-col">
        <input
          type="text"
          className="h-14 border border-[#6e6e73] rounded-lg px-3 py-2 bg-transparent placeholder-[#6e6e73]"
          placeholder="Email"
        />
      </div>
    </div>
  );
}

export default Step1;
