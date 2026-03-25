const CartPage = () => {
  return (
    <>
      <main className="pt-40 pb-32 px-6 md:px-12 lg:px-20 max-w-[1440px] mx-auto">
        <header className="mb-20">
          <h1 className="text-5xl md:text-6xl font-headline font-bold tracking-tight text-primary">
            Your Bag
          </h1>
          <p className="mt-4 font-body text-on-surface-variant tracking-wide">
            Review your selected pieces from the Digital Atelier.
          </p>
        </header>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
          {/* Cart Items List */}
          <div className="lg:col-span-8 space-y-16">
            {/* Item 1 */}
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-full md:w-48 aspect-[3/4] bg-surface-container-low overflow-hidden rounded-md">
                <img
                  alt="Tailored Wool Coat"
                  className="w-full h-full object-cover"
                  data-alt="Close-up of a high-end navy blue tailored wool coat hanging in a minimalist studio with soft architectural lighting"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUUtDwbvRKTD9xj7BrzjWTbcB03i86N6BO7mAhK3uthpMa9t1sBjuhp3iqezheXdp9PxwDInPjT0GQCQjPrra2VVoF30ubAgSQXWxvSSrmfhLRpTyYa6Do6a25HUPJNxyt24IJAJKT8shtRc15Xp3z5HZhVlbfZgQpzG0mnOfSgY4740mxlNvk7VR7I4gbLmHLJkvy_SPJnkBdk_napvCz3H98x5JAX-kETegvXW6WuaN_pY9bN3-X4BfpmMHose7jmZpamIBGOoc"
                />
              </div>
              <div className="flex-1 flex flex-col justify-between h-full py-2">
                <div className="flex justify-between items-start w-full">
                  <div>
                    <h3 className="text-xl font-headline font-semibold text-on-surface">
                      Architectural Wool Coat
                    </h3>
                    <p className="text-xs font-label uppercase tracking-widest text-on-surface-variant mt-1">
                      Midnight Navy / Size L
                    </p>
                    <p className="text-xs font-label uppercase tracking-widest text-outline mt-1">
                      SKU: GL-2024-WC-01
                    </p>
                  </div>
                  <p className="text-lg font-headline font-medium text-primary">
                    $1,250.00
                  </p>
                </div>
                <div className="flex justify-between items-center mt-8">
                  <div className="flex items-center border-b border-outline-variant pb-1">
                    <button className="p-1 hover:text-primary transition-colors">
                      <span className="material-symbols-outlined">remove</span>
                    </button>
                    <span className="px-4 font-body text-sm font-medium">
                      1
                    </span>
                    <button className="p-1 hover:text-primary transition-colors">
                      <span className="material-symbols-outlined">add</span>
                    </button>
                  </div>
                  <button className="text-[10px] font-label uppercase tracking-widest text-outline hover:text-error transition-colors flex items-center gap-2">
                    <span className="material-symbols-outlined text-[14px]">
                      close
                    </span>{" "}
                    Remove
                  </button>
                </div>
              </div>
            </div>
            {/* Item 2 */}
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-full md:w-48 aspect-[3/4] bg-surface-container-low overflow-hidden rounded-md">
                <img
                  alt="Silk Evening Shirt"
                  className="w-full h-full object-cover"
                  data-alt="Premium silk cream colored button-down shirt draped elegantly on a textured surface with dramatic fashion lighting"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAiALA55d5-4HbqQB9b6NBDyytk7onLu3X33EeRW_EvetWw3P_wP2dDDhjMIKcBLYNJ6lQiuT4Mtb8C60wYRB7De6C9Yv0CjNk9oE4JKT4S626nDgSbXd6fXLKUT5a2tCNQ0_-CaLYTudy_ePO2pAM5RhNQYSxLLptd4QxmbuG4x74SBCetuJVoUQRfKeej_d2ewzV_mau1Ic8Oe96iE_BJrA8poFP3u622jsSfxhccI4_U9fTlSJjSsDAKpXZiIf5BkJEyxFY50k"
                />
              </div>
              <div className="flex-1 flex flex-col justify-between h-full py-2">
                <div className="flex justify-between items-start w-full">
                  <div>
                    <h3 className="text-xl font-headline font-semibold text-on-surface">
                      Satin Silk Fluid Shirt
                    </h3>
                    <p className="text-xs font-label uppercase tracking-widest text-on-surface-variant mt-1">
                      Ivory / Size M
                    </p>
                    <p className="text-xs font-label uppercase tracking-widest text-outline mt-1">
                      SKU: GL-2024-SS-08
                    </p>
                  </div>
                  <p className="text-lg font-headline font-medium text-primary">
                    $480.00
                  </p>
                </div>
                <div className="flex justify-between items-center mt-8">
                  <div className="flex items-center border-b border-outline-variant pb-1">
                    <button className="p-1 hover:text-primary transition-colors">
                      <span className="material-symbols-outlined">remove</span>
                    </button>
                    <span className="px-4 font-body text-sm font-medium">
                      1
                    </span>
                    <button className="p-1 hover:text-primary transition-colors">
                      <span className="material-symbols-outlined">add</span>
                    </button>
                  </div>
                  <button className="text-[10px] font-label uppercase tracking-widest text-outline hover:text-error transition-colors flex items-center gap-2">
                    <span className="material-symbols-outlined text-[14px]">
                      close
                    </span>{" "}
                    Remove
                  </button>
                </div>
              </div>
            </div>
            {/* Item 3 */}
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-full md:w-48 aspect-[3/4] bg-surface-container-low overflow-hidden rounded-md">
                <img
                  alt="Minimalist Leather Belt"
                  className="w-full h-full object-cover"
                  data-alt="High-end black leather belt with a minimalist silver buckle shown in detail against a dark cool-toned background"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmfjUCt-oOJSxRIGTdlZMVhYCPwnQMAsqQbyQCbkPjTRe4rUn4_nVJJWyMqr3tHZsEU1iUzga9r6GknNy8_s6T08yZVV0A_NDXjEyELlUW-nIbnq74HUJRIjBH2qYXU7aiPUTQmfwmEszXf4Mi03kt5F4SefR7D5oyP2G_2SNJVSaR-K6cr1gYVzPRP2WXWE8oUmYeF2qo7l9P0fkeZopA8t3RWB7xUz4wvki7xTJ1A9XpAN73bsGrxe0PchtVWyde4ni4qOuy5w4"
                />
              </div>
              <div className="flex-1 flex flex-col justify-between h-full py-2">
                <div className="flex justify-between items-start w-full">
                  <div>
                    <h3 className="text-xl font-headline font-semibold text-on-surface">
                      Precision Leather Belt
                    </h3>
                    <p className="text-xs font-label uppercase tracking-widest text-on-surface-variant mt-1">
                      Obsidian / One Size
                    </p>
                    <p className="text-xs font-label uppercase tracking-widest text-outline mt-1">
                      SKU: GL-2024-AC-12
                    </p>
                  </div>
                  <p className="text-lg font-headline font-medium text-primary">
                    $220.00
                  </p>
                </div>
                <div className="flex justify-between items-center mt-8">
                  <div className="flex items-center border-b border-outline-variant pb-1">
                    <button className="p-1 hover:text-primary transition-colors">
                      <span className="material-symbols-outlined">remove</span>
                    </button>
                    <span className="px-4 font-body text-sm font-medium">
                      1
                    </span>
                    <button className="p-1 hover:text-primary transition-colors">
                      <span className="material-symbols-outlined">add</span>
                    </button>
                  </div>
                  <button className="text-[10px] font-label uppercase tracking-widest text-outline hover:text-error transition-colors flex items-center gap-2">
                    <span className="material-symbols-outlined text-[14px]">
                      close
                    </span>{" "}
                    Remove
                  </button>
                </div>
              </div>
            </div>
          </div>
          {/* Order Summary */}
          <div className="lg:col-span-4">
            <div className="bg-surface-container-lowest p-10 sticky top-40 rounded-sm">
              <h2 className="text-2xl font-headline font-bold text-primary mb-10 tracking-tight">
                Order Summary
              </h2>
              <div className="space-y-6">
                <div className="flex justify-between items-center text-sm font-body">
                  <span className="text-on-surface-variant">Subtotal</span>
                  <span className="text-primary font-semibold">$1,950.00</span>
                </div>
                <div className="flex justify-between items-center text-sm font-body">
                  <span className="text-on-surface-variant">Shipping</span>
                  <span className="text-primary font-semibold">$25.00</span>
                </div>
                <div className="flex justify-between items-center text-sm font-body">
                  <span className="text-on-surface-variant">Tax Estimate</span>
                  <span className="text-primary font-semibold">$156.00</span>
                </div>
                <div className="pt-6 mt-6 border-t border-surface-container-high flex justify-between items-center">
                  <span className="text-lg font-headline font-bold text-primary uppercase tracking-wider">
                    Total
                  </span>
                  <span className="text-2xl font-headline font-bold text-primary">
                    $2,131.00
                  </span>
                </div>
              </div>
              <button className="w-full mt-12 bg-primary text-on-primary py-6 px-8 rounded-md font-manrope uppercase tracking-[0.2em] text-xs font-bold hover:bg-primary-container transition-all duration-300 scale-100 active:scale-[0.98]">
                Proceed to Checkout
              </button>
              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-outline">
                    local_shipping
                  </span>
                  <p className="text-[11px] text-on-surface-variant leading-relaxed">
                    Complimentary carbon-neutral shipping on all orders over
                    $1,000.
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-outline">
                    verified_user
                  </span>
                  <p className="text-[11px] text-on-surface-variant leading-relaxed">
                    Secure transaction with 256-bit encryption. Hand-wrapped
                    editorial packaging included.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Recommended / Cross-sell */}
        <section className="mt-40 border-t border-surface-container-high pt-24">
          <h2 className="text-3xl font-headline font-bold text-primary mb-12 tracking-tight">
            Complete the Look
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="group cursor-pointer">
              <div className="aspect-[3/4] bg-surface-container overflow-hidden rounded-sm mb-4">
                <img
                  alt="Wool Trousers"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  data-alt="Matching navy blue high-waist wool trousers displayed on a minimalist grey background"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2nE1cHLv2H3ymPifplmPDYNofsRnV3WYS4j0AMNqxrtjk5tzwiPZZerK7kJdqk6j_wYISGJrofXRF-L3nptuXuYTjLiTa-hSayZatu3_BYXBsNwwY7laR9eTaFi_xhrc65h1_TQ5BDXUQ27K7hW0tp8VfNZcaZ97MbWbzPBCIb6GHYiCx41CvKtKDDu_E9sG7ffkCg9UYbreGIz5Pgsp501qLWNNY9iS56eBs7gBPXu2YCaRQi4Io7LG5k66n3-7-eHEpJEUJNyk"
                />
              </div>
              <h4 className="font-headline font-semibold text-sm">
                Wide-Leg Wool Trouser
              </h4>
              <p className="text-xs text-on-surface-variant mt-1">$350.00</p>
            </div>
            <div className="group cursor-pointer">
              <div className="aspect-[3/4] bg-surface-container overflow-hidden rounded-sm mb-4">
                <img
                  alt="Leather Boots"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  data-alt="Sleek black pointed-toe leather boots with a sculptural heel shot from a low angle on polished concrete"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDT8pra2-_02M9TPAqV52Z72jLz8K3kBXMpoz5cl9qhY4oDGFK_4L_yPdbkPAPaGSsTuMt6SuCc4q7bcIeAWWZ2TRo36Cvi0ocB9UojC8mJ_5y2BMoz1j1nZtYvOy4kxLehZEBcbNNz_UHmSeCpjRbHLjBzELz14-GPuhzMtxq18f5eygfFsdIoq0DOieh3Fa9uoeJ-UT1O_UfsC4CtuDCVhiP2-d-9nAbgc_-CSEk2_7HpFSRdA4SWNN01S1PPG4eb0bh1-498LfM"
                />
              </div>
              <h4 className="font-headline font-semibold text-sm">
                Sculptural Ankle Boot
              </h4>
              <p className="text-xs text-on-surface-variant mt-1">$890.00</p>
            </div>
            <div className="group cursor-pointer">
              <div className="aspect-[3/4] bg-surface-container overflow-hidden rounded-sm mb-4">
                <img
                  alt="Cashmere Scarf"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  data-alt="Soft cashmere scarf in charcoal grey draped over a white stone pedestal in soft natural light"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAO3_r4sNEImtPfdBy4QjNtZcbZqSu_lkIL-8Ifm9iDPDhY-3OtelAaKB1TouLEca5emHIKkdvKTOP7AEuJpodpM72GufdWRkMpuNUMLSAVMif2gPaRrOhO7s_u3rHo1IvhUZ-2O9BXVOKH1nHSe81cwNa1VFaOsVKY0pJ_taYQBn-y9RZL80eZqnTjAUy9sI3X3apxC4xBBddlPo7luUXLKrNbn_boN2jX3gIbC4dTrFTfQ7K5hy9dfAT9JN0-efEkN9bSYZmOkqo"
                />
              </div>
              <h4 className="font-headline font-semibold text-sm">
                Hand-Woven Cashmere Scarf
              </h4>
              <p className="text-xs text-on-surface-variant mt-1">$210.00</p>
            </div>
            <div className="group cursor-pointer">
              <div className="aspect-[3/4] bg-surface-container overflow-hidden rounded-sm mb-4">
                <img
                  alt="Minimalist Watch"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  data-alt="High-end minimalist silver watch with a white face and black leather strap on a cool marble surface"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDuqqkovT62no2xzNfvnduvpOsAkEpzPRD8mDB5OcWLRF40UGQZoum7WB8mYMA5POyCbzmw3CRyndHVw-IIYAtl2eZYbMDCthdzKBXWi-25c1tsESXQuXliJMiuskJK2puDwAI9pCQaHpH-XQRoiCM1T7IdJ7EbfTmBPQJTFp4dapUspZfAQ1LPcvr1kp0HBdrzC8EBB47Bi6z1828mNKqfsQ5GEkSUtgIH_ORhhxLuR3MrR_5df2knuclbp6X-a8Iiy14ssp95Cv0"
                />
              </div>
              <h4 className="font-headline font-semibold text-sm">
                Atelier Edition Watch
              </h4>
              <p className="text-xs text-on-surface-variant mt-1">$1,400.00</p>
            </div>
          </div>
        </section>
      </main>
      {/* Footer */}
      <footer className="bg-[#f3f3f3] dark:bg-slate-900 w-full pt-32 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-20 max-w-[1920px] mx-auto">
          <div className="space-y-6">
            <span className="text-lg font-bold text-[#00003c] dark:text-white">
              GILL
            </span>
            <p className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 leading-loose">
              Defining the intersection of <br />
              high-fashion editorial and <br />
              digital craftsmanship.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <span className="font-manrope text-[10px] tracking-widest uppercase font-bold text-[#00003c]">
              Collections
            </span>
            <a
              className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 hover:underline underline-offset-8 transition-all"
              href="#"
            >
              New Arrivals
            </a>
            <a
              className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 hover:underline underline-offset-8 transition-all"
              href="#"
            >
              Essentials
            </a>
            <a
              className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 hover:underline underline-offset-8 transition-all"
              href="#"
            >
              Editorial Journal
            </a>
          </div>
          <div className="flex flex-col gap-4">
            <span className="font-manrope text-[10px] tracking-widest uppercase font-bold text-[#00003c]">
              Support
            </span>
            <a
              className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 hover:underline underline-offset-8 transition-all"
              href="#"
            >
              Shipping &amp; Returns
            </a>
            <a
              className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 hover:underline underline-offset-8 transition-all"
              href="#"
            >
              Privacy Policy
            </a>
            <a
              className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 hover:underline underline-offset-8 transition-all"
              href="#"
            >
              Newsletter Signup
            </a>
          </div>
          <div className="flex flex-col gap-4">
            <span className="font-manrope text-[10px] tracking-widest uppercase font-bold text-[#00003c]">
              Social
            </span>
            <a
              className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 hover:underline underline-offset-8 transition-all"
              href="#"
            >
              Instagram
            </a>
            <a
              className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 hover:underline underline-offset-8 transition-all"
              href="#"
            >
              LinkedIn
            </a>
          </div>
        </div>
        <div className="mt-24 px-20 max-w-[1920px] mx-auto">
          <p className="font-manrope text-[10px] tracking-widest uppercase text-slate-400">
            © 2024 GILL CLOTHING. THE DIGITAL ATELIER.
          </p>
        </div>
      </footer>
    </>
  );
};

export default CartPage;
