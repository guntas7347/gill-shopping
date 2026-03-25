import Link from "next/link";

const CheckoutPage = () => {
  return (
    <>
      {/* Suppression of Nav Shell as per Task-Focused/Transactional rule */}
      <header className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl px-12 h-24 flex items-center justify-between">
        <Link
          href="/"
          className="text-2xl font-bold tracking-tighter text-primary"
        >
          GILL
        </Link>
        <div className="flex items-center gap-4 text-on-surface-variant">
          <span className="material-symbols-outlined text-[20px]">lock</span>
          <span className="font-label text-[11px] uppercase tracking-widest font-semibold">
            Secure Checkout
          </span>
        </div>
      </header>
      <main className="max-w-[1440px] mx-auto pt-44 pb-32 px-12 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
          {/* Left Column: Shipping & Payment */}
          <section className="lg:col-span-7">
            <div className="mb-16">
              <h1 className="text-4xl font-bold tracking-tight text-primary mb-2">
                Shipping Information
              </h1>
              <p className="text-on-surface-variant font-body">
                Please enter your delivery details below.
              </p>
            </div>
            <form className="space-y-12">
              {/* Contact Information */}
              <div className="space-y-8">
                <label className="block">
                  <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">
                    Email Address
                  </span>
                  <input
                    className="input-minimal w-full"
                    placeholder="email@example.com"
                    type="email"
                  />
                </label>
              </div>
              {/* Shipping Address */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <label className="block">
                  <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">
                    First Name
                  </span>
                  <input
                    className="input-minimal w-full"
                    placeholder="Jane"
                    type="text"
                  />
                </label>
                <label className="block">
                  <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">
                    Last Name
                  </span>
                  <input
                    className="input-minimal w-full"
                    placeholder="Doe"
                    type="text"
                  />
                </label>
              </div>
              <label className="block">
                <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">
                  Address
                </span>
                <input
                  className="input-minimal w-full"
                  placeholder="Street Address, Apartment, Suite"
                  type="text"
                />
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <label className="block md:col-span-1">
                  <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">
                    City
                  </span>
                  <input
                    className="input-minimal w-full"
                    placeholder="New York"
                    type="text"
                  />
                </label>
                <label className="block md:col-span-1">
                  <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">
                    State
                  </span>
                  <input
                    className="input-minimal w-full"
                    placeholder="NY"
                    type="text"
                  />
                </label>
                <label className="block md:col-span-1">
                  <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">
                    Zip Code
                  </span>
                  <input
                    className="input-minimal w-full"
                    placeholder={"10001"}
                    type="text"
                  />
                </label>
              </div>
              {/* Payment Method */}
              <div className="pt-16">
                <h2 className="text-2xl font-bold text-primary mb-12">
                  Payment Method
                </h2>
                <div className="space-y-8">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-12 h-8 bg-surface-container rounded-sm flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary text-xl">
                        credit_card
                      </span>
                    </div>
                    <span className="font-body text-sm font-medium">
                      Credit or Debit Card
                    </span>
                  </div>
                  <label className="block">
                    <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">
                      Card Number
                    </span>
                    <input
                      className="input-minimal w-full"
                      placeholder="0000 0000 0000 0000"
                      type="text"
                    />
                  </label>
                  <div className="grid grid-cols-2 gap-8">
                    <label className="block">
                      <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">
                        Expiry Date
                      </span>
                      <input
                        className="input-minimal w-full"
                        placeholder="MM / YY"
                        type="text"
                      />
                    </label>
                    <label className="block">
                      <span className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">
                        CVC
                      </span>
                      <input
                        className="input-minimal w-full"
                        placeholder={"123"}
                        type="text"
                      />
                    </label>
                  </div>
                </div>
              </div>
            </form>
          </section>
          {/* Right Column: Order Summary */}
          <aside className="lg:col-span-5">
            <div className="bg-surface-container-low p-12 lg:sticky lg:top-36 rounded-sm">
              <h2 className="text-xl font-bold tracking-tight text-primary mb-10">
                Order Summary
              </h2>
              {/* Product List */}
              <div className="space-y-8 mb-12">
                <div className="flex gap-6">
                  <div className="w-24 h-32 bg-surface-container-highest overflow-hidden rounded-sm flex-shrink-0">
                    <img
                      className="w-full h-full object-cover"
                      data-alt="Close-up of a high-quality tailored navy blue wool overcoat hanging in a bright minimal studio"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCkgN-Wu98c2JNBIdznT6k_-P2JXhqCVJsBdnm1XC9fBGJnmofbNsziFBOOA91musTfb-AfX2qsL3ngh9npGWyYxSQC7pqmIhjvdOthwD9a9D1Wy0I48HiD1bLaLcv9yuG1PjKE1tGPt242cGBlWuv1IKwGe4ZEeDJys9cuMk1O3GTXetV4wHIQfak8bSvjEp6ScqwV-8DVBN8kWHO9Ecibjtnxdmm_HyY34SKnnGMII3L_VGsFlPK3C_CHz5JJbkDteSUPMXEoUxQ"
                    />
                  </div>
                  <div className="flex flex-col justify-between py-1">
                    <div>
                      <h3 className="font-bold text-sm text-primary">
                        Signature Atelier Coat
                      </h3>
                      <p className="text-xs text-on-surface-variant mt-1">
                        Midnight Navy / Size L
                      </p>
                    </div>
                    <span className="font-bold text-sm text-primary">
                      $1,250.00
                    </span>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-24 h-32 bg-surface-container-highest overflow-hidden rounded-sm flex-shrink-0">
                    <img
                      className="w-full h-full object-cover"
                      data-alt="Soft textured white organic cotton t-shirt neatly folded on a light grey stone surface with soft shadows"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuClv39oyu5kYMvFsOhxwMkC8SDXalFmfFJVR4kemBKBCb9DnZ2XpVcBY4nRHimmUrV9g23GEs95HFndHO81ZV-exlzD-w2Nfh66clgMN2AG5txi7MGaYOlmYnB-CwVDn00ReU6mziurWRprW8GabpM77afucmJenhYYtf5QcZMzYJaGAEtLTVCfBR02D3Y90JgeTA-ehWsetIiRTOePu0KEJ7IFwQ2RAj52_IKZXzLqhxBYa6b7Qbnuq9p1qPDEWt0EWULX37crlt4"
                    />
                  </div>
                  <div className="flex flex-col justify-between py-1">
                    <div>
                      <h3 className="font-bold text-sm text-primary">
                        Raw Cotton Essential
                      </h3>
                      <p className="text-xs text-on-surface-variant mt-1">
                        Bone White / Size M
                      </p>
                    </div>
                    <span className="font-bold text-sm text-primary">
                      $85.00
                    </span>
                  </div>
                </div>
              </div>
              {/* Cost Breakdown */}
              <div className="space-y-4 pt-8 border-t border-outline-variant/30">
                <div className="flex justify-between text-sm">
                  <span className="text-on-surface-variant">Subtotal</span>
                  <span className="font-medium text-primary">$1,335.00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-on-surface-variant">Shipping</span>
                  <span className="font-medium text-primary">Free</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-on-surface-variant">
                    Estimated Taxes
                  </span>
                  <span className="font-medium text-primary">$106.80</span>
                </div>
                <div className="flex justify-between pt-6 border-t border-outline-variant text-lg font-bold">
                  <span className="text-primary">Total</span>
                  <span className="text-primary">$1,441.80</span>
                </div>
              </div>
              {/* Place Order Action */}
              <button className="w-full mt-12 bg-primary text-on-primary py-5 rounded-md font-headline font-bold text-sm uppercase tracking-[0.2em] hover:bg-primary-container transition-all duration-300 active:scale-[0.98]">
                Place Order
              </button>
              {/* Trust Badges */}
              <div className="mt-8 flex items-center justify-center gap-6 text-[10px] uppercase tracking-widest text-on-surface-variant font-bold opacity-60">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px]">
                    verified_user
                  </span>
                  <span>Secure SSL</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-[16px]">
                    local_shipping
                  </span>
                  <span>Insured Delivery</span>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
      <footer className="bg-surface-container-low w-full pt-32 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-20 max-w-[1920px] mx-auto">
          <div className="space-y-6">
            <div className="text-lg font-bold text-primary">GILL</div>
            <p className="font-manrope text-[10px] tracking-widest uppercase leading-relaxed text-slate-500">
              © 2024 GILL CLOTHING.
              <br />
              THE DIGITAL ATELIER.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="font-manrope text-[10px] tracking-widest uppercase font-bold text-primary">
              Support
            </h4>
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
              Privacy
            </a>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="font-manrope text-[10px] tracking-widest uppercase font-bold text-primary">
              Company
            </h4>
            <a
              className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 hover:underline underline-offset-8 transition-all"
              href="#"
            >
              Sustainability
            </a>
            <a
              className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 hover:underline underline-offset-8 transition-all"
              href="#"
            >
              Journal
            </a>
          </div>
          <div className="flex flex-col gap-4">
            <h4 className="font-manrope text-[10px] tracking-widest uppercase font-bold text-primary">
              Newsletter
            </h4>
            <p className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 mb-2">
              Subscribe for atelier updates.
            </p>
            <div className="relative">
              <input
                className="bg-transparent border-b border-outline-variant text-[10px] tracking-widest uppercase w-full pb-2 focus:outline-none focus:border-primary"
                placeholder="EMAIL ADDRESS"
                type="email"
              />
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default CheckoutPage;
