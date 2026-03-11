import React from "react";

export default function Shipping({ formData, handleInputChange, errors }: any) {
  return (
    <section>
      <div className="mb-6">
        <h2 className="text-2xl font-serif text-[#e7e5e4] flex items-center gap-3 mb-2">
          <span className="text-[#c2a383] text-sm tracking-widest font-sans uppercase">
            02
          </span>{" "}
          Shipping Address
        </h2>
        <p className="text-xs text-[#78716c] font-light tracking-wide pl-9">
          Please provide accurate details for a seamless delivery experience.
          (available only inside Dhaka)
        </p>
      </div>

      <div className="flex flex-col gap-5">
        {/* Row 1: District & Thana */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2">
            <label className="text-[10px] text-[#a8a29e] uppercase tracking-widest px-1">
              District / City *
            </label>
            <input
              type="text"
              name="district"
              disabled
              value={"Dhaka"}
              onChange={handleInputChange}
              placeholder="e.g., Dhaka"
              className={`w-full bg-[#120f0e] border ${errors.district ? "border-[#e01a59]" : "border-white/10"} text-[#e7e5e4] focus:border-[#c2a383] rounded-sm px-4 py-3.5 outline-none transition-all placeholder:text-[#57534e]`}
            />
            {errors.district && (
              <span className="text-[10px] text-[#e01a59] px-1">
                {errors.district}
              </span>
            )}
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-[10px] text-[#a8a29e] uppercase tracking-widest px-1">
              Thana *
            </label>
            <input
              type="text"
              name="thana"
              value={formData.thana}
              onChange={handleInputChange}
              placeholder="e.g., Dhanmondi, Kotwali, Savar"
              className={`w-full bg-[#120f0e] border ${errors.thana ? "border-[#e01a59]" : "border-white/10"} text-[#e7e5e4] focus:border-[#c2a383] rounded-sm px-4 py-3.5 outline-none transition-all placeholder:text-[#57534e]`}
            />
            {errors.thana && (
              <span className="text-[10px] text-[#e01a59] px-1">
                {errors.thana}
              </span>
            )}
          </div>
        </div>

        {/* Row 2: Full Detailed Address */}
        <div className="flex flex-col gap-2">
          <label className="text-[10px] text-[#a8a29e] uppercase tracking-widest px-1">
            Detailed Address *
          </label>
          <textarea
            name="address"
            value={formData.address}
            onChange={handleInputChange}
            placeholder="House, Road, Block, Sector or Village / Para Name"
            rows={3}
            className={`w-full bg-[#120f0e] border ${errors.address ? "border-[#e01a59]" : "border-white/10"} text-[#e7e5e4] focus:border-[#c2a383] rounded-sm px-4 py-3.5 outline-none transition-all placeholder:text-[#57534e] resize-none leading-relaxed`}
          />
          {errors.address && (
            <span className="text-[10px] text-[#e01a59] px-1">
              {errors.address}
            </span>
          )}
        </div>

        {/* Row 3: The BD delivery lifesaver - Landmark */}
        <div className="flex flex-col gap-2">
          <label className="text-[10px] text-[#a8a29e] uppercase tracking-widest px-1 flex justify-between">
            <span>Nearest Landmark</span>
            <span className="text-[#57534e] italic tracking-normal capitalize">
              Optional but helpful
            </span>
          </label>
          <input
            type="text"
            name="landmark"
            value={formData.landmark}
            onChange={handleInputChange}
            placeholder="e.g., Opposite of ABC tower, Next to Rahmania Mashjid"
            className={`w-full bg-[#120f0e] border ${errors.landmark ? "border-[#e01a59]" : "border-white/10"} text-[#e7e5e4] focus:border-[#c2a383] rounded-sm px-4 py-3.5 outline-none transition-all placeholder:text-[#57534e]`}
          />
          {errors.landmark && (
            <span className="text-[10px] text-[#e01a59] px-1">
              {errors.landmark}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
