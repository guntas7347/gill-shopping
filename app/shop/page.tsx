const ShopPage = () => {
  return (
    <>
      <main className="pt-24 min-h-screen">
        {/* Hero Title Section */}
        <header className="px-12 py-32 max-w-[1920px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
            <div className="md:col-span-8">
              <span className="font-label text-[10px] tracking-[0.2em] uppercase text-on-surface-variant mb-4 block">
                New Season 2024
              </span>
              <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter text-primary leading-[0.9]">
                The Summer
                <br />
                Essential.
              </h1>
            </div>
            <div className="md:col-span-4 pb-2">
              <p className="text-on-surface-variant font-body text-lg max-w-sm leading-relaxed">
                Meticulously crafted silhouettes designed for the modern
                movement. Explore our curated selection of architectural
                essentials.
              </p>
            </div>
          </div>
        </header>
        {/* Shopping Canvas */}
        <section className="px-12 pb-32 max-w-[1920px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-20">
            {/* Filter Sidebar */}
            <aside className="w-full lg:w-64 flex-shrink-0">
              <div className="sticky top-40 space-y-12">
                {/* Category */}
                <div>
                  <h3 className="font-headline text-[11px] uppercase tracking-widest font-bold text-primary mb-6">
                    Category
                  </h3>
                  <ul className="space-y-4">
                    <li>
                      <a
                        className="font-label text-sm text-primary font-medium hover:opacity-70 transition-opacity"
                        href="#"
                      >
                        All Products
                      </a>
                    </li>
                    <li>
                      <a
                        className="font-label text-sm text-on-surface-variant hover:text-primary transition-colors"
                        href="#"
                      >
                        Tailoring
                      </a>
                    </li>
                    <li>
                      <a
                        className="font-label text-sm text-on-surface-variant hover:text-primary transition-colors"
                        href="#"
                      >
                        Essentials
                      </a>
                    </li>
                    <li>
                      <a
                        className="font-label text-sm text-on-surface-variant hover:text-primary transition-colors"
                        href="#"
                      >
                        Outerwear
                      </a>
                    </li>
                    <li>
                      <a
                        className="font-label text-sm text-on-surface-variant hover:text-primary transition-colors"
                        href="#"
                      >
                        Accessories
                      </a>
                    </li>
                  </ul>
                </div>
                {/* Colors */}
                <div>
                  <h3 className="font-headline text-[11px] uppercase tracking-widest font-bold text-primary mb-6">
                    Palette
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    <button className="w-6 h-6 rounded-full bg-primary ring-offset-2 ring-1 ring-primary" />
                    <button className="w-6 h-6 rounded-full bg-[#f3f3f3] border border-outline-variant" />
                    <button className="w-6 h-6 rounded-full bg-[#d2b48c]" />
                    <button className="w-6 h-6 rounded-full bg-[#2f3131]" />
                    <button className="w-6 h-6 rounded-full bg-[#e0e0ff]" />
                  </div>
                </div>
                {/* Size */}
                <div>
                  <h3 className="font-headline text-[11px] uppercase tracking-widest font-bold text-primary mb-6">
                    Size
                  </h3>
                  <div className="grid grid-cols-4 gap-2">
                    <button className="py-2 border border-outline-variant text-[10px] font-bold hover:bg-primary hover:text-white hover:border-primary transition-all">
                      XS
                    </button>
                    <button className="py-2 border border-outline-variant text-[10px] font-bold hover:bg-primary hover:text-white hover:border-primary transition-all">
                      S
                    </button>
                    <button className="py-2 border border-primary bg-primary text-white text-[10px] font-bold transition-all">
                      M
                    </button>
                    <button className="py-2 border border-outline-variant text-[10px] font-bold hover:bg-primary hover:text-white hover:border-primary transition-all">
                      L
                    </button>
                    <button className="py-2 border border-outline-variant text-[10px] font-bold hover:bg-primary hover:text-white hover:border-primary transition-all">
                      XL
                    </button>
                  </div>
                </div>
                {/* Price Range */}
                <div>
                  <h3 className="font-headline text-[11px] uppercase tracking-widest font-bold text-primary mb-6">
                    Price
                  </h3>
                  <input
                    className="w-full accent-primary bg-surface-container appearance-none h-[2px]"
                    max={1000}
                    min={0}
                    type="range"
                  />
                  <div className="flex justify-between mt-4 font-label text-[10px] text-on-surface-variant uppercase tracking-wider">
                    <span>$0</span>
                    <span>$1,000+</span>
                  </div>
                </div>
              </div>
            </aside>
            {/* Product Grid */}
            <div className="flex-grow">
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-10 gap-y-20">
                {/* Product Card 1 */}
                <div className="group cursor-pointer">
                  <div className="aspect-[3/4] overflow-hidden bg-surface-container-low mb-6 relative">
                    <img
                      alt="Navy Tailored Blazer"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      data-alt="Close-up of a premium navy blue tailored blazer on a minimalist hanger against an off-white architectural background with soft shadows"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDtlpc3XAVFDLBipwdd_7YMxQkHQUKjbPzCOXChi5wNstCNeEffRL7cn41tVy6lgmNgrH4VCFVw4uomWnF4gPj7l2RVYTH7kPv8DM71kVxH6hfPoTbNMye23xYroco7upyvauCes1UBEr_6k24lvJIUCmI5slBjtqFKWWOWmsmfRg7gPb9Z74lg0XeJQZwslz5n_NyrBHchpMjtF3YOS5dJM8YY_k1O3jRPqNYHIsWFlMwjPug8VXQ3_cCZCBdgt0lZrcFTtKYZFzE"
                    />
                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500" />
                    <div className="absolute bottom-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <button
                        className="bg-primary text-white p-4 shadow-xl material-symbols-outlined"
                        data-icon="add"
                      >
                        add
                      </button>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <span className="font-label text-[9px] uppercase tracking-[0.2em] text-on-surface-variant">
                      Outerwear / Navy
                    </span>
                    <h3 className="font-headline text-lg font-semibold text-primary">
                      Atelier Tailored Blazer
                    </h3>
                    <p className="font-body text-sm text-on-surface-variant font-medium">
                      $420.00
                    </p>
                  </div>
                </div>
                {/* Product Card 2 */}
                <div className="group cursor-pointer">
                  <div className="aspect-[3/4] overflow-hidden bg-surface-container-low mb-6 relative">
                    <img
                      alt="Structured Cotton Shirt"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      data-alt="Detail of a crisp white structured cotton shirt with minimal stitching and high-end fabric texture under bright gallery lighting"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuA85LeP35kG74XMHRgeP9St8o8JmCa7ZXG6lkd4DQxcsBucvVPJZKrsrHxZujFbUEaTXubHhhxldctjP9hHJaCPZs9gHcLEks_vW1omH-DH1xbmityzwVxUKN6gh_z8CxglhFpDRC_OGGC-GwXODgoH4BwoBnV7GqFxd4OoTWJ38NtKM6NRcAuSVMe5ClY3aPkIhfg6v8AQ3UIRAmA2bcphWEopRZhrM4X1j7uZoShv43e2bkv2imtoKAP4Hk5zwL0KRNiOspYCpwI"
                    />
                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500" />
                    <div className="absolute bottom-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <button
                        className="bg-primary text-white p-4 shadow-xl material-symbols-outlined"
                        data-icon="add"
                      >
                        add
                      </button>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <span className="font-label text-[9px] uppercase tracking-[0.2em] text-on-surface-variant">
                      Essentials / Optic White
                    </span>
                    <h3 className="font-headline text-lg font-semibold text-primary">
                      Sculptural Oxford Shirt
                    </h3>
                    <p className="font-body text-sm text-on-surface-variant font-medium">
                      $185.00
                    </p>
                  </div>
                </div>
                {/* Product Card 3 */}
                <div className="group cursor-pointer">
                  <div className="aspect-[3/4] overflow-hidden bg-surface-container-low mb-6 relative">
                    <img
                      alt="Linen Trousers"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      data-alt="Wide-leg organic linen trousers in a sand beige color draped elegantly in a studio setting with warm natural sunlight"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqzodAXHcsdUcXOQ-Cp2lbsctZo4023_fXTc-nkYdV1yRwKxIN7lqce2fJwTy6LwVVZGt89pX0OmYwV98tGg3oOTJVr9tSspQ0BYcMAv4WiQWH_kwhEXJFnJeftsOna6YBHT6xlaWjibXpQ4J60gqvDALVRFEHjAktQU0qOKQcE04QxeC7rIyHl8kb1Z9SzJasLwyPGiReGz_3i9nBd4mZNQqG1C3QvYf9KZcluHUEz8yNXyaAxJU3ZNXnxQqNdh51WK8JYEQnpEw"
                    />
                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500" />
                    <div className="absolute bottom-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <button
                        className="bg-primary text-white p-4 shadow-xl material-symbols-outlined"
                        data-icon="add"
                      >
                        add
                      </button>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <span className="font-label text-[9px] uppercase tracking-[0.2em] text-on-surface-variant">
                      Bottoms / Sand
                    </span>
                    <h3 className="font-headline text-lg font-semibold text-primary">
                      Wide-Leg Linen Trouser
                    </h3>
                    <p className="font-body text-sm text-on-surface-variant font-medium">
                      $260.00
                    </p>
                  </div>
                </div>
                {/* Product Card 4 */}
                <div className="group cursor-pointer">
                  <div className="aspect-[3/4] overflow-hidden bg-surface-container-low mb-6 relative">
                    <img
                      alt="Leather Tote"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      data-alt="High-fashion oversized black leather tote bag with architectural handles placed on a concrete block with dramatic shadows"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCyAX_0jbCP5Xd8XbPzRvKp6Zb4kBqsf9UZEPaYlheiYhoXAscCSNsKEgzwHkKtD51LnbB_ZHrKGDmtKj9VFU1yY6gQc3exc-r9kRMf_kpQZc40GSbQ3Bae1-xFqPX-HVaGBzEb3htw0v92X0Iv0dPECW-hRXEO0_6Citq_j9p4ZBawHl2C-j_0JjbFNiiO-NIhsYNREkLCt1PDO0jtEn5DMmuw3eQQ5MMZS4PB_crzIAcye_hpXXdz8CHEuakolpv0Z9a-IW6GiBo"
                    />
                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500" />
                    <div className="absolute bottom-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <button
                        className="bg-primary text-white p-4 shadow-xl material-symbols-outlined"
                        data-icon="add"
                      >
                        add
                      </button>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <span className="font-label text-[9px] uppercase tracking-[0.2em] text-on-surface-variant">
                      Accessories / Noir
                    </span>
                    <h3 className="font-headline text-lg font-semibold text-primary">
                      Architectural Leather Tote
                    </h3>
                    <p className="font-body text-sm text-on-surface-variant font-medium">
                      $590.00
                    </p>
                  </div>
                </div>
                {/* Product Card 5 */}
                <div className="group cursor-pointer">
                  <div className="aspect-[3/4] overflow-hidden bg-surface-container-low mb-6 relative">
                    <img
                      alt="Merino Knit"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      data-alt="Fine gauge merino wool knit sweater in charcoal grey texture close-up showing intricate weave and premium finish"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbTKN7Zk0xUByGWyCBbhUmCgNBYPrd-IK1AZ_sG7-piVfmrbYcumA9JVb4J8YrFosXHaiNmDKshpxNyKww9Dc1wJBQCE_8_bezwFXqA9kgfKAHoSqs0UXA9qT1iAZA6gw3P91_jVkDkMh3Nu4S0lNfpWx6MIco24FbBgG1uu5QK8lRkW4Q_YeTutBhFcJ_Icmb_V4W9noDu6_usce2EA9OsXGmeR819zPE0LknJs6wpIboKajMaSt5xWRiB4QrohVeeZO7w0Fw2jc"
                    />
                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500" />
                    <div className="absolute bottom-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <button
                        className="bg-primary text-white p-4 shadow-xl material-symbols-outlined"
                        data-icon="add"
                      >
                        add
                      </button>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <span className="font-label text-[9px] uppercase tracking-[0.2em] text-on-surface-variant">
                      Knitwear / Charcoal
                    </span>
                    <h3 className="font-headline text-lg font-semibold text-primary">
                      Fine Gauge Merino Crew
                    </h3>
                    <p className="font-body text-sm text-on-surface-variant font-medium">
                      $210.00
                    </p>
                  </div>
                </div>
                {/* Product Card 6 */}
                <div className="group cursor-pointer">
                  <div className="aspect-[3/4] overflow-hidden bg-surface-container-low mb-6 relative">
                    <img
                      alt="Minimalist Sneakers"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      data-alt="Pair of minimalist low-top sneakers in off-white leather with a clean silhouette on a reflective surface"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-Oi00rQrbY5eNybhC0M9Hh8ogL_9XzFMWqAk320VeG8Gs28eJuM9lb-jC4KqOviquVfwTzR3TO2JItTkU1Gxq4QpZ8aG9L9doTSlXIlWvq11xYAlldwJ9dYwXz-3nT2ClaUtpZf3kNHXYPmKn4VZTZlsLi5Rk4AS2Y2b8Y83n1T5aLfxdLssZxGtuUsKJZ3cMMAZ02zIfYbMJRhB6P_sU3Pp_pksZELE4rYbw_YkBdmo102W2khiAT9sjH2X-9Jyc4eAlcJCUGaI"
                    />
                    <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-500" />
                    <div className="absolute bottom-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <button
                        className="bg-primary text-white p-4 shadow-xl material-symbols-outlined"
                        data-icon="add"
                      >
                        add
                      </button>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <span className="font-label text-[9px] uppercase tracking-[0.2em] text-on-surface-variant">
                      Footwear / Bone
                    </span>
                    <h3 className="font-headline text-lg font-semibold text-primary">
                      Monochrome Studio Sneaker
                    </h3>
                    <p className="font-body text-sm text-on-surface-variant font-medium">
                      $340.00
                    </p>
                  </div>
                </div>
              </div>
              {/* Pagination */}
              <div className="mt-32 flex justify-center items-center gap-12">
                <button
                  className="material-symbols-outlined text-outline-variant hover:text-primary transition-colors"
                  data-icon="arrow_back_ios"
                >
                  arrow_back_ios
                </button>
                <div className="flex gap-8 items-center">
                  <span className="font-label text-[11px] font-bold text-primary tracking-widest border-b-2 border-primary pb-1">
                    01
                  </span>
                  <span className="font-label text-[11px] text-outline hover:text-primary cursor-pointer transition-colors tracking-widest">
                    02
                  </span>
                  <span className="font-label text-[11px] text-outline hover:text-primary cursor-pointer transition-colors tracking-widest">
                    03
                  </span>
                </div>
                <button
                  className="material-symbols-outlined text-outline-variant hover:text-primary transition-colors"
                  data-icon="arrow_forward_ios"
                >
                  arrow_forward_ios
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
      {/* Footer */}
      <footer className="w-full pt-32 pb-12 bg-[#f3f3f3] dark:bg-slate-900">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-20 max-w-[1920px] mx-auto">
          <div className="space-y-6">
            <span className="text-lg font-bold text-[#00003c] dark:text-white">
              GILL
            </span>
            <p className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 leading-relaxed">
              A digital atelier specializing in architectural garments and
              enduring silhouettes.
            </p>
          </div>
          <div>
            <h4 className="font-manrope text-[11px] font-bold text-[#00003c] mb-6 tracking-widest uppercase">
              Collections
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 hover:underline underline-offset-8 transition-all"
                  href="#"
                >
                  New Arrivals
                </a>
              </li>
              <li>
                <a
                  className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 hover:underline underline-offset-8 transition-all"
                  href="#"
                >
                  Lookbook
                </a>
              </li>
              <li>
                <a
                  className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 hover:underline underline-offset-8 transition-all"
                  href="#"
                >
                  Sustainability
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-manrope text-[11px] font-bold text-[#00003c] mb-6 tracking-widest uppercase">
              Client Services
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 hover:underline underline-offset-8 transition-all"
                  href="#"
                >
                  Shipping &amp; Returns
                </a>
              </li>
              <li>
                <a
                  className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 hover:underline underline-offset-8 transition-all"
                  href="#"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 hover:underline underline-offset-8 transition-all"
                  href="#"
                >
                  Privacy
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-manrope text-[11px] font-bold text-[#00003c] mb-6 tracking-widest uppercase">
              Newsletter
            </h4>
            <div className="relative">
              <input
                className="w-full bg-transparent border-b border-outline-variant py-2 font-manrope text-[10px] tracking-widest uppercase focus:outline-none focus:border-primary transition-colors"
                placeholder="YOUR@EMAIL.COM"
                type="email"
              />
              <button
                className="absolute right-0 bottom-2 material-symbols-outlined text-[16px]"
                data-icon="east"
              >
                east
              </button>
            </div>
          </div>
        </div>
        <div className="mt-32 px-20 max-w-[1920px] mx-auto flex flex-col md:flex-row justify-between gap-8 border-t border-slate-200 pt-12">
          <span className="font-manrope text-[10px] tracking-widest uppercase text-slate-500">
            © 2024 GILL CLOTHING. THE DIGITAL ATELIER.
          </span>
          <div className="flex gap-8">
            <a
              className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 hover:text-primary"
              href="#"
            >
              Instagram
            </a>
            <a
              className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 hover:text-primary"
              href="#"
            >
              Twitter
            </a>
            <a
              className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 hover:text-primary"
              href="#"
            >
              Pinterest
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};

export default ShopPage;
