const ProductPage = () => {
  return (
    <>
      <main className="pt-32 pb-24 max-w-[1920px] mx-auto px-12">
        {/* Product Detail Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          {/* Left: High-Impact Visuals */}
          <div className="lg:col-span-7 space-y-12">
            <div className="aspect-[4/5] overflow-hidden bg-surface-container-low rounded-lg">
              <img
                alt="Navy Wool Blazer"
                className="w-full h-full object-cover"
                data-alt="Close up shot of a tailored navy blue wool blazer on a minimalist background with soft cinematic lighting highlighting the fabric texture"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBd3wvbt-8eDiFfadfTKQx4FCpnzV_o4SXuA1aPKcs-ciwK7UIa3pT8sq1cyD35Ba1XYlSj5d_0Cpx2fk499I-zZZbvH9bvZI2-Syuj7WYQB1IHteTRrZiCxNz9phmHWycnfY9rg5e85ensntXJO2zl9YwXutzaxlC2sipgZd794JNJwoiSS0jjpkL4UZY29L1Xgrnp45L100XV1fozTMtalKy1R5Rst9n9mj5HJD88YzZE0kcloHXZOkMDvkH043igo1Iy8ragrFk"
              />
            </div>
            <div className="grid grid-cols-2 gap-8">
              <div className="aspect-[3/4] overflow-hidden bg-surface-container-low rounded-lg">
                <img
                  alt="Detail view"
                  className="w-full h-full object-cover"
                  data-alt="Detail of a classic blazer cuff with high-quality buttons and fine stitching on premium navy wool material"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAuMAf77igZbL2jS1IygA4YYfeJ8h41mwoodG38Dw6Ucc_Uip3kd-3m5QlaCBxV84_f3YQNWqqDCcTwktvZ33wdrPacFhLUvf7af_NA7EWFL7WNwXKnJnjSgze3Mjrzkocf3GkFnSFdHvYY3W-pi62Uv0NlBLCClOD7oMQHrQ5fTqPzk004c638zFGrgyZ4ajF6HHCNRsd6gMQ6MV_LEQJY4Ai0eRKXwQOkvgRYLWjtcKtfua7aDjpVbcBrnBBVIqlTJrgspuvnM5E"
                />
              </div>
              <div className="aspect-[3/4] overflow-hidden bg-surface-container-low rounded-lg">
                <img
                  alt="Style view"
                  className="w-full h-full object-cover"
                  data-alt="Full body shot of a model wearing a navy blazer in an architectural studio setting with expansive whitespace and clean lines"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqET69Ux6d_zpfWaTf9MprgZQQmcP1z5K72GkfpEADw-rpZClYHXex7pft-7CGVHqPi7pWfUGz3pkOXGk4i8QrLrPOELO-haTmI4i1-hsXyG3Q33fs5oF7EyCZzQegxP8ex0_BqI4VvqLu267HQqmPUHkOpDktQPWx6nuzZtw99RDGOpPTPEPCQTO5WJ9l4OwCGSXjYA7J6S3wujJS8n5ZHD_o9soyN3761_aO0B932ysT0-tf6JHukcTEVpTjZ_51StYkj6cYN3Q"
                />
              </div>
            </div>
          </div>
          {/* Right: Sophisticated Information */}
          <div className="lg:col-span-5 lg:sticky lg:top-40">
            <div className="space-y-10">
              <div className="space-y-4">
                <p className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant font-semibold">
                  Collections / Tailoring
                </p>
                <h1 className="text-5xl font-extrabold tracking-tighter text-primary leading-tight">
                  Navy Wool Blazer
                </h1>
                <p className="text-2xl font-light text-on-surface">$845.00</p>
              </div>
              <div className="space-y-6">
                <p className="text-on-surface-variant leading-relaxed font-body text-base">
                  An architectural masterpiece in tailoring. Crafted from
                  super-fine 120s Italian wool, this navy blazer features a soft
                  shoulder and a half-canvas construction for a drape that feels
                  bespoke. The interior is finished with a hand-stitched silk
                  lining.
                </p>
                <div className="flex gap-8 items-center text-[11px] uppercase tracking-widest font-bold text-on-surface py-4 border-y border-outline-variant/20">
                  <span className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px]">
                      eco
                    </span>
                    Traceable Wool
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px]">
                      architecture
                    </span>
                    Italian Origin
                  </span>
                </div>
              </div>
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between items-end mb-4">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-on-surface">
                      Select Size
                    </span>
                    <button className="text-[10px] uppercase tracking-widest text-on-surface-variant underline underline-offset-4 hover:text-primary transition-colors">
                      Size Guide
                    </button>
                  </div>
                  <div className="grid grid-cols-5 gap-3">
                    <button className="h-12 border border-outline-variant flex items-center justify-center text-xs hover:border-primary transition-all rounded-md">
                      46
                    </button>
                    <button className="h-12 border border-primary bg-primary text-on-primary flex items-center justify-center text-xs rounded-md">
                      48
                    </button>
                    <button className="h-12 border border-outline-variant flex items-center justify-center text-xs hover:border-primary transition-all rounded-md">
                      50
                    </button>
                    <button className="h-12 border border-outline-variant flex items-center justify-center text-xs hover:border-primary transition-all rounded-md">
                      52
                    </button>
                    <button className="h-12 border border-outline-variant opacity-40 cursor-not-allowed flex items-center justify-center text-xs rounded-md">
                      54
                    </button>
                  </div>
                </div>
                <div className="space-y-4 pt-4">
                  <button className="w-full bg-primary text-on-primary py-6 text-xs uppercase tracking-[0.2em] font-bold hover:bg-primary-container transition-all flex items-center justify-center gap-3 rounded-md group">
                    Add to Cart
                    <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
                      arrow_forward
                    </span>
                  </button>
                  <button className="w-full py-6 text-xs uppercase tracking-[0.2em] font-bold border border-outline-variant hover:border-primary transition-all rounded-md">
                    Save to Wishlist
                  </button>
                </div>
              </div>
              <div className="pt-8 space-y-6 border-t border-outline-variant/10">
                <details className="group">
                  <summary className="list-none flex justify-between items-center cursor-pointer text-[11px] uppercase tracking-widest font-bold text-on-surface">
                    Fabric &amp; Care
                    <span className="material-symbols-outlined group-open:rotate-180 transition-transform">
                      expand_more
                    </span>
                  </summary>
                  <div className="pt-4 text-sm text-on-surface-variant font-body leading-relaxed">
                    100% Super 120s Virgin Wool. Dry clean only. Iron at low
                    temperature if required. Designed for a lifetime of use.
                  </div>
                </details>
                <details className="group">
                  <summary className="list-none flex justify-between items-center cursor-pointer text-[11px] uppercase tracking-widest font-bold text-on-surface">
                    Shipping &amp; Returns
                    <span className="material-symbols-outlined group-open:rotate-180 transition-transform">
                      expand_more
                    </span>
                  </summary>
                  <div className="pt-4 text-sm text-on-surface-variant font-body leading-relaxed">
                    Complimentary express shipping on all orders over $500.
                    Returns accepted within 14 days of delivery.
                  </div>
                </details>
              </div>
            </div>
          </div>
        </div>
        {/* Curated Recommendations */}
        <section className="mt-48 space-y-12">
          <div className="flex justify-between items-end border-b border-outline-variant/10 pb-8">
            <h2 className="text-3xl font-bold tracking-tighter text-primary">
              Complete the Look
            </h2>
            <a
              className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant border-b border-on-surface-variant/40 pb-1 hover:text-primary transition-colors"
              href="#"
            >
              View Collection
            </a>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Rec 1 */}
            <div className="group cursor-pointer">
              <div className="aspect-[3/4] overflow-hidden bg-surface-container rounded-md mb-6 relative">
                <img
                  alt="Wool Trousers"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  data-alt="Premium slim fit wool trousers in charcoal grey, photographed in sharp focus with a clean editorial aesthetic"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDK00qMuSV9LL_M2J4l9Iv1RA-N5pN7At8wC4KfYTFd0t-Isw7Az848vGHhIqsZki5BWwlq0L-a5XKUsFu_K5JAuIcEWXZ33Qky5g3sGiTQJA49_VY6vb-wY3jMUB2LKn_kiiVgxYlX-tAsv7PeiiD01UE5wxth1ZlVQIrI_3bgRhTTC8bP5XNS9g_Gm2xsrsJdO_iNOoHfdhB69qgUYWPJEZjotsvWAKEGEdJVvsRC0-fMp30W2dE6T1Ry2NmCtLlyQG73U2Rpz3M"
                />
              </div>
              <div className="space-y-1">
                <p className="text-[11px] uppercase tracking-widest text-on-surface font-bold">
                  Charcoal Wool Trousers
                </p>
                <p className="text-[11px] text-on-surface-variant">$320.00</p>
              </div>
            </div>
            {/* Rec 2 */}
            <div className="group cursor-pointer">
              <div className="aspect-[3/4] overflow-hidden bg-surface-container rounded-md mb-6 relative">
                <img
                  alt="Cotton Shirt"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  data-alt="Crisp white organic cotton button-up shirt neatly folded on a grey stone surface with soft morning light"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhqB30Bz5jC7EDBpQBOrY46AkUMXa33YJZ9eF_Duq7QGV4b4mlskN_1Fuu6eYxcCVs0BLeVk7C1Zx8gvEWSEjyHcpJ4U2vE3vpxFnZsLyeN0wwZEc8uoOYVeqQ5_OQB5Tm8Cd9MScfnSx4DCTSxcXNCAxXJjdHAs2IyYwNprNQrr5-nWyhedXA1Sh0zhefD06s0c9xA9GxQHwrt2KLeedI0sbbJ0VqOOJxwvjfPlnyybL_-c-snZ1_urmUMxiXFjT840TY3RtXKBM"
                />
              </div>
              <div className="space-y-1">
                <p className="text-[11px] uppercase tracking-widest text-on-surface font-bold">
                  Poplin Dress Shirt
                </p>
                <p className="text-[11px] text-on-surface-variant">$185.00</p>
              </div>
            </div>
            {/* Rec 3 */}
            <div className="group cursor-pointer">
              <div className="aspect-[3/4] overflow-hidden bg-surface-container rounded-md mb-6 relative">
                <img
                  alt="Derby Shoes"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  data-alt="Elegant handcrafted black leather derby shoes with a polished finish, set against a dark minimalist background"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjbxRSr1nB7vdKXx1LD3l5EDUzRxMbYn8JitkpRnPtP-iiDxtzzkyP0Qo22Jhy2JW7jyqBzlT3o4j4YsOSgwzLB-sI3iMUTCXuICYAS9uZa-EmnjJDlA0834hgX-0mP2HjbCCynNvzv9fFI0I4ovuiYuMmxylGwk8E92CI5JIGF3Ov-K0qG_fzGl4vuANq-KWSvUGD0p9g3VxrwOJCovvO0gdcAol_y0HOt8W1V9MqgrkyXDSQ6Fbxrl2ht633mwExgglVnHHItWw"
                />
              </div>
              <div className="space-y-1">
                <p className="text-[11px] uppercase tracking-widest text-on-surface font-bold">
                  Cap-Toe Derbys
                </p>
                <p className="text-[11px] text-on-surface-variant">$550.00</p>
              </div>
            </div>
            {/* Rec 4 */}
            <div className="group cursor-pointer">
              <div className="aspect-[3/4] overflow-hidden bg-surface-container rounded-md mb-6 relative">
                <img
                  alt="Silk Tie"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  data-alt="Textured navy and burgundy silk knit tie draped over a minimalist wooden rail with soft side lighting"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCmRP8RV7pojqZamIR9dzkJXXd4vjOCWmIsG-YszFLNrirShmAoqGKTQPmp3GtYaWXaa57YM6tb_Ei1awpLKPUvZQbuPZkLYFJzYwhjWsVDVdNSAumiyDeXwv3nMKUW6cLITDlwQnAQR2h_nr1Or0h-IJycAr_ROUTHimf49PBP5CMv9LYRq1eAuUYilaXJLVXRk-2MVNIo3Xldw5pnGGuc240XF4Q60o_ceF5qXAdMEzPSCkpSDr-tIbHJU2WUCbiiTOBYpmRIOE"
                />
              </div>
              <div className="space-y-1">
                <p className="text-[11px] uppercase tracking-widest text-on-surface font-bold">
                  Silk Knit Tie
                </p>
                <p className="text-[11px] text-on-surface-variant">$115.00</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      {/* Footer Section */}
      <footer className="w-full pt-32 pb-12 bg-[#f3f3f3] dark:bg-slate-900 border-none">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-20 max-w-[1920px] mx-auto">
          <div className="space-y-6">
            <div className="text-lg font-bold text-[#00003c] dark:text-white">
              GILL
            </div>
            <p className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 leading-loose">
              Defining the modern uniform through architectural precision and
              ethical craftsmanship.
            </p>
          </div>
          <div className="space-y-6">
            <h4 className="font-manrope text-[10px] tracking-widest uppercase font-bold text-[#00003c] dark:text-white">
              Customer Care
            </h4>
            <div className="flex flex-col gap-4">
              <a
                className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 hover:underline underline-offset-8 transition-all hover:opacity-80"
                href="#"
              >
                Shipping &amp; Returns
              </a>
              <a
                className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 hover:underline underline-offset-8 transition-all hover:opacity-80"
                href="#"
              >
                Track Order
              </a>
              <a
                className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 hover:underline underline-offset-8 transition-all hover:opacity-80"
                href="#"
              >
                Gift Cards
              </a>
            </div>
          </div>
          <div className="space-y-6">
            <h4 className="font-manrope text-[10px] tracking-widest uppercase font-bold text-[#00003c] dark:text-white">
              The Atelier
            </h4>
            <div className="flex flex-col gap-4">
              <a
                className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 hover:underline underline-offset-8 transition-all hover:opacity-80"
                href="#"
              >
                Collection
              </a>
              <a
                className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 hover:underline underline-offset-8 transition-all hover:opacity-80"
                href="#"
              >
                Sustainability
              </a>
              <a
                className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 hover:underline underline-offset-8 transition-all hover:opacity-80"
                href="#"
              >
                Journal
              </a>
            </div>
          </div>
          <div className="space-y-6">
            <h4 className="font-manrope text-[10px] tracking-widest uppercase font-bold text-[#00003c] dark:text-white">
              Connect
            </h4>
            <div className="flex flex-col gap-4">
              <a
                className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 hover:underline underline-offset-8 transition-all hover:opacity-80"
                href="#"
              >
                Newsletter Signup
              </a>
              <a
                className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 hover:underline underline-offset-8 transition-all hover:opacity-80"
                href="#"
              >
                Instagram
              </a>
              <a
                className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 hover:underline underline-offset-8 transition-all hover:opacity-80"
                href="#"
              >
                Privacy
              </a>
            </div>
          </div>
        </div>
        <div className="mt-20 text-center px-20">
          <p className="font-manrope text-[10px] tracking-widest uppercase text-slate-500">
            © 2024 GILL CLOTHING. THE DIGITAL ATELIER.
          </p>
        </div>
      </footer>
    </>
  );
};

export default ProductPage;
