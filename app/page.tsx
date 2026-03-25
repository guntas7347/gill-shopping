import Image from "next/image";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center overflow-hidden pt-24">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover grayscale-[20%]"
            data-alt="Editorial fashion photograph of a minimalist model in luxury knitwear standing against a clean architectural concrete background with soft natural side lighting."
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7Q20uEqOmFipVTuagc2RTNeHVnLXgPjGPL6MJi5dWjC6A5ZVdA8ZbISPshojIZJGi8fkK-IOSuxgzmG6MHuCuMojV24BRR3-rfUha81H9UZH3b1TP6CtfErkan8gDtL8lK4mx-FiM0zNrklKl86l4MWgBcEzZzTBM0txUGIMztU6NmT3C9ezdxvBD1LNnRmOHFK6T6uMfo5ntJrsCN_TS5r8RmAqb3vPhHpfmHBr5X8XaJJkEZr1Q9sN4SWwpOGWUIqC_nVv4HXI"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/40 to-transparent" />
        </div>
        <div className="relative z-10 px-12 md:px-24 w-full max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-2">
          <div className="space-y-8 max-w-xl">
            <span className="label-sm uppercase tracking-[0.2em] font-medium text-on-surface-variant">
              The 2024 Collection
            </span>
            <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight text-primary leading-[0.9]">
              ESSENCE <br /> OF FORM.
            </h1>
            <p className="text-lg md:text-xl text-on-surface-variant max-w-md font-body leading-relaxed">
              Meticulously crafted staples that bridge the gap between
              architectural precision and tactile comfort.
            </p>
            <div className="pt-4">
              <a
                className="inline-flex items-center px-10 py-5 bg-primary text-on-primary font-headline uppercase tracking-widest text-xs font-bold rounded-md hover:bg-primary-container transition-all hover:translate-x-1"
                href="#"
              >
                Shop Now
              </a>
            </div>
          </div>
        </div>
      </section>
      {/* Asymmetric Collections Section */}
      <section className="py-32 px-12 md:px-24 bg-surface max-w-[1920px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Side Title (Editorial Tension) */}
          <div className="md:col-span-3 flex flex-col justify-between py-8">
            <div>
              <h2 className="text-4xl font-extrabold tracking-tighter text-primary">
                FEATURED <br /> CURATIONS
              </h2>
              <div className="w-12 h-1 bg-primary mt-6" />
            </div>
            <p className="text-sm text-on-surface-variant font-body leading-relaxed max-w-[200px] mt-12 md:mt-0">
              A dialogue between sustainable materials and timeless silhouettes.
            </p>
          </div>
          {/* Main Feature Card */}
          <div className="md:col-span-5">
            <div className="group relative overflow-hidden bg-surface-container-lowest">
              <img
                className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-105"
                data-alt="High-end menswear collection featuring neutral toned coats and sweaters arranged in an artistic studio setting with warm directional light."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-oMPQXjBKYnlD36cexybgm54tON72sjEYugQDaGKW-RyZ_Is4JOrdJRFoAKghsz06FDldPZHZ8VY1KbG68QHAKAOSVfAybDR2mUDgmdPijPboPA6Src_THffoDBOJrLVe0seqm0_5GwcGHUP0WLrLxepLZZTyoybLES_cYpdCKNZPL3LMd70G1YMXY9lRBsZ6Sy9HOY7msAFNtvKw77TmwEbECN1Cz2dkwX2F_Mf1KdcNlLQRcTP1vpf1a3Ahl7xw7hgOTCagKIQ"
              />
              <div className="absolute bottom-0 left-0 p-8 w-full bg-gradient-to-t from-black/20 to-transparent">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Modern Essentials
                </h3>
                <a
                  className="text-white text-[10px] uppercase tracking-widest font-bold border-b border-white/40 pb-1 hover:border-white transition-all"
                  href="#"
                >
                  Explore Series
                </a>
              </div>
            </div>
          </div>
          {/* Secondary Feature Card (Offset) */}
          <div className="md:col-span-4 mt-12 md:mt-24">
            <div className="group relative overflow-hidden bg-surface-container-lowest">
              <img
                className="w-full aspect-[4/5] object-cover transition-transform duration-700 group-hover:scale-105"
                data-alt="Close up detail of high quality wool fabric texture on a luxury coat draped over a minimalist chair in a bright airy room."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoss3f5NqppkD8bxJ1n_xttJGvf3hei4jWbY2yVJt4EiC34c47axIhH8DHl6ZuoFHOUFK6Um_RXJJMsDQZksZ_JrotSKbu0o3flJwbzH3d4jgFrvHOS51Ez1nn9q-xpIke9u3_zSF-oM5GLtwJ8ZKhjp6qvjk7wk2lFd7RIoxU8VRiwipnyAZxvi1VUjgjK8KWRU1jU2pGy7WLdxSbuXrF77MOR_-UJE3AVBvF_YYIdv9Jr5xM0CJXcBZs0xTtPRcGS_HXV2VtKfg"
              />
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <h3 className="text-2xl font-bold text-primary mb-2">
                  Autumn / Winter
                </h3>
                <a
                  className="text-primary text-[10px] uppercase tracking-widest font-bold border-b border-primary/40 pb-1 hover:border-primary transition-all"
                  href="#"
                >
                  View Lookbook
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Quote/Intermission Section (Whitespace Focus) */}
      <section className="py-48 px-12 text-center bg-surface-container-low">
        <div className="max-w-4xl mx-auto space-y-12">
          <span
            className="material-symbols-outlined text-4xl text-primary-container opacity-20"
            data-icon="format_quote"
          >
            format_quote
          </span>
          <h2 className="text-3xl md:text-5xl font-light italic text-primary/80 font-headline leading-tight">
            "We believe in the longevity of aesthetics. Every piece is a
            commitment to the art of subtraction."
          </h2>
          <p className="font-manrope uppercase tracking-[0.3em] text-[10px] font-bold text-primary">
            The Atelier Philosophy
          </p>
        </div>
      </section>
      {/* Newsletter Sign-up Section */}
      <section className="py-32 px-12 md:px-24 max-w-[1920px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
          <div className="relative">
            <img
              className="w-full aspect-square object-cover"
              data-alt="Interior of a luxury fashion boutique with minimalist displays, clean lines, and soft ambient lighting creating a gallery-like atmosphere."
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC69RW4loagooUTk9-bNNwlyn9SJHBYKRWdZ-vObNkViABtkBe48AqOlAYIX2qc-EC8VM67Qt4eSLV-zc7CE16soTu2B4VAmLpT4oAhZzbRrXSBvcETIOg5fMgWlr7eiOMXHLn4gtLHOJ0FF3u5Vun3UsS_U2dkJltW2-2a57LIA7XSevJVB5_G5gq-L967p0uyLoeWEsTF77MqY1Ium3sABBsUhurw5yQuAegQxEnUYHCw2x6CjtbILI_f7f8siw3EU6_n9GEJ8Uw"
            />
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-primary-container/10 -z-10" />
          </div>
          <div className="space-y-10">
            <h2 className="text-4xl font-extrabold tracking-tighter text-primary">
              STAY WITHIN <br /> THE CIRCLE.
            </h2>
            <p className="text-on-surface-variant font-body leading-relaxed max-w-sm">
              Receive exclusive access to new collection previews, atelier
              journals, and private event invitations.
            </p>
            <form className="space-y-6 max-w-md">
              <div className="relative group">
                <input
                  className="w-full bg-transparent border-t-0 border-x-0 border-b border-outline-variant py-4 px-0 focus:ring-0 focus:border-primary placeholder:text-slate-400 transition-all text-sm"
                  placeholder="Email Address"
                  type="email"
                />
                <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-primary group-focus-within:w-full transition-all duration-300" />
              </div>
              <button
                className="group flex items-center gap-4 text-[11px] uppercase tracking-[0.2em] font-bold text-primary hover:opacity-70 transition-all"
                type="submit"
              >
                Subscribe to Journal
                <span
                  className="material-symbols-outlined text-sm group-hover:translate-x-2 transition-transform"
                  data-icon="arrow_forward"
                >
                  arrow_forward
                </span>
              </button>
            </form>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="w-full pt-32 pb-12 bg-[#f3f3f3] dark:bg-slate-900">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 px-20 max-w-[1920px] mx-auto">
          <div className="space-y-8">
            <div className="text-lg font-bold text-[#00003c] dark:text-white">
              GILL
            </div>
            <p className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 leading-loose">
              Defining the intersection of <br /> modern architecture and <br />{" "}
              high-performance textiles.
            </p>
          </div>
          <div className="space-y-6">
            <h4 className="font-manrope text-[10px] tracking-widest uppercase font-bold text-[#00003c] dark:text-slate-200">
              Shop
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 hover:underline underline-offset-8 transition-all"
                  href="#"
                >
                  Collection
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
              <li>
                <a
                  className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 hover:underline underline-offset-8 transition-all"
                  href="#"
                >
                  Journal
                </a>
              </li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="font-manrope text-[10px] tracking-widest uppercase font-bold text-[#00003c] dark:text-slate-200">
              Service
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
                  Privacy
                </a>
              </li>
              <li>
                <a
                  className="font-manrope text-[10px] tracking-widest uppercase text-slate-500 hover:underline underline-offset-8 transition-all"
                  href="#"
                >
                  Newsletter Signup
                </a>
              </li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="font-manrope text-[10px] tracking-widest uppercase font-bold text-[#00003c] dark:text-slate-200">
              Social
            </h4>
            <div className="flex gap-4">
              <a
                className="text-slate-500 hover:text-primary transition-colors"
                href="#"
              >
                <span className="material-symbols-outlined" data-icon="share">
                  share
                </span>
              </a>
              <a
                className="text-slate-500 hover:text-primary transition-colors"
                href="#"
              >
                <span
                  className="material-symbols-outlined"
                  data-icon="photo_camera"
                >
                  photo_camera
                </span>
              </a>
            </div>
          </div>
        </div>
        <div className="mt-24 px-20 flex justify-between items-center border-t border-slate-200 dark:border-slate-800 pt-8">
          <span className="font-manrope text-[10px] tracking-widest uppercase text-slate-400">
            © 2024 GILL CLOTHING. THE DIGITAL ATELIER.
          </span>
          <div className="flex gap-8">
            <span className="font-manrope text-[10px] tracking-widest uppercase text-slate-400">
              London
            </span>
            <span className="font-manrope text-[10px] tracking-widest uppercase text-slate-400">
              Paris
            </span>
            <span className="font-manrope text-[10px] tracking-widest uppercase text-slate-400">
              New York
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
