import React from "react";

export default function Contact({ formData, handleInputChange, errors }: any) {
  return (
    <section>
      <div className="mb-6">
        <h2 className="text-2xl font-serif text-[#e7e5e4] flex items-center gap-3 mb-2">
          <span className="text-[#c2a383] text-sm tracking-widest font-sans uppercase">
            01
          </span>{" "}
          Contact Details
        </h2>
      </div>

      <div className="flex flex-col gap-5">
        {/* Full Name */}
        <div className="flex flex-col gap-2">
          <label className="text-[10px] text-[#a8a29e] uppercase tracking-widest px-1">
            Full Name *
          </label>
          <input
            type="text"
            name="fullName" // MUST match state key
            value={formData.fullName}
            onChange={handleInputChange}
            placeholder="e.g., Mahbub Islam"
            className={`w-full bg-[#120f0e] border ${errors.fullName ? "border-[#e01a59]" : "border-white/10"} text-[#e7e5e4] focus:border-[#c2a383] rounded-sm px-4 py-3.5 outline-none transition-all placeholder:text-[#57534e]`}
          />
          {errors.fullName && (
            <span className="text-[10px] text-[#e01a59] px-1">
              {errors.fullName}
            </span>
          )}
        </div>

        {/* Phone Numbers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Primary Phone with BD Prefix */}
          <div className="flex flex-col gap-2">
            <label className="text-[10px] text-[#a8a29e] uppercase tracking-widest px-1">
              Phone *
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#78716c] font-mono text-sm">
                +88
              </span>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                placeholder="017XXXXXXXX"
                className={`w-full bg-[#120f0e] border ${errors.phone ? "border-[#e01a59]" : "border-white/10"} text-[#e7e5e4] focus:border-[#c2a383] rounded-sm pl-14 pr-4 py-3.5 outline-none transition-all placeholder:text-[#57534e] font-mono`}
              />
            </div>
            {errors.phone && (
              <span className="text-[10px] text-[#e01a59] px-1">
                {errors.phone}
              </span>
            )}
          </div>

          {/* Email */}
          <div className="flex flex-col gap-2">
            <label className="text-[10px] text-[#a8a29e] uppercase tracking-widest px-1 flex justify-between">
              <span>Email</span>
              <span className="text-[#57534e] italic tracking-normal capitalize">
                Optional but recommended
              </span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="e.g., hello@example.com"
              className={`w-full bg-[#120f0e] border ${errors.email ? "border-[#e01a59]" : "border-white/10"} text-[#e7e5e4] focus:border-[#c2a383] rounded-sm px-4 py-3.5 outline-none transition-all placeholder:text-[#57534e] font-mono`}
            />
            {errors.email && (
              <span className="text-[10px] text-[#e01a59] px-1">
                {errors.email}
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
