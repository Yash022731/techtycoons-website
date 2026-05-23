export default function TechTycoonsWebsite() {
  const packages = [
    {
      name: 'TP-Link VIGI 4CH PTZ Package',
      price: 'R11,599',
      features: ['4x C540 PTZ Cameras', '4CH PoE NVR', '500GB HDD', 'Smart Detection'],
      official: 'https://www.tp-link.com/'
    },
    {
      name: 'TP-Link VIGI 8CH Package',
      price: 'R17,999',
      features: ['8x IP Cameras', '8CH PoE NVR', '1TB HDD', 'Colour Night Vision'],
      official: 'https://www.tp-link.com/'
    },
    {
      name: 'Tiandy 8CH Package',
      price: 'R7,999',
      features: ['8x Tiandy Cameras', '8CH NVR', 'AI Detection', 'Remote Viewing'],
      official: 'https://en.tiandy.com/'
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Header */}
      <header className="border-b border-cyan-500/20 bg-black/90 sticky top-0 z-50 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-3xl font-bold text-cyan-400">TechTycoons(PTY)Ltd</h1>
            <p className="text-sm text-gray-400 tracking-widest">TECHNOLOGY | SECURITY | CONNECTION</p>
          </div>

          <nav className="hidden md:flex gap-8 text-sm">
            <a href="#home" className="hover:text-cyan-400">Home</a>
            <a href="#services" className="hover:text-cyan-400">Services</a>
            <a href="#packages" className="hover:text-cyan-400">Packages</a>
            <a href="#networking" className="hover:text-cyan-400">Networking</a>
            <a href="#contact" className="hover:text-cyan-400">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden py-28 px-6 bg-gradient-to-b from-cyan-950/30 to-black">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-6xl font-black leading-tight">
              SECURE TODAY.
              <span className="block text-cyan-400">CONNECT TOMORROW.</span>
            </h2>

            <p className="mt-6 text-gray-300 text-lg leading-relaxed">
              Integrated CCTV & Networking solutions designed to secure,
              connect and empower every space you manage.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <button className="bg-cyan-500 hover:bg-cyan-400 text-black px-6 py-3 rounded-2xl font-semibold shadow-lg shadow-cyan-500/30">
                Get Quote
              </button>

              <button className="border border-cyan-500 text-cyan-400 px-6 py-3 rounded-2xl hover:bg-cyan-500/10">
                WhatsApp Us
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-zinc-900 rounded-3xl p-6 border border-cyan-500/20">
              <h3 className="text-xl font-bold text-cyan-400">CCTV Solutions</h3>
              <ul className="mt-4 space-y-2 text-gray-300 text-sm">
                <li>TP-Link VIGI</li>
                <li>Hikvision</li>
                <li>Dahua</li>
                <li>Uniview</li>
                <li>Tiandy</li>
              </ul>
            </div>

            <div className="bg-zinc-900 rounded-3xl p-6 border border-cyan-500/20">
              <h3 className="text-xl font-bold text-cyan-400">Networking</h3>
              <ul className="mt-4 space-y-2 text-gray-300 text-sm">
                <li>TP-Link Omada</li>
                <li>Ubiquiti UniFi</li>
                <li>Fibre Networking</li>
                <li>Structured Cabling</li>
                <li>Wireless Solutions</li>
              </ul>
            </div>

            <div className="col-span-2 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-3xl p-8 border border-cyan-500/20">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-4xl font-bold text-cyan-400">24/7</p>
                  <p className="text-gray-400 text-sm">Protection</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-cyan-400">AI</p>
                  <p className="text-gray-400 text-sm">Detection</p>
                </div>
                <div>
                  <p className="text-4xl font-bold text-cyan-400">Remote</p>
                  <p className="text-gray-400 text-sm">Viewing</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {['Residential Homes', 'Complex & Estates', 'Warehouses', 'Small Businesses'].map((item) => (
            <div key={item} className="bg-zinc-900 rounded-3xl border border-cyan-500/20 p-6 hover:border-cyan-400 transition-all">
              <div className="h-44 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/10 mb-5" />
              <h3 className="text-xl font-bold mb-3">{item}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Advanced CCTV and networking infrastructure designed specifically for {item.toLowerCase()}.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="bg-zinc-950 py-24 px-6 border-t border-cyan-500/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12 flex-wrap gap-4">
            <div>
              <h2 className="text-5xl font-black">Featured CCTV Packages</h2>
              <p className="text-gray-400 mt-3">Browse our latest security system packages.</p>
            </div>

            <button className="border border-cyan-500 text-cyan-400 px-5 py-3 rounded-2xl hover:bg-cyan-500/10">
              View All Packages
            </button>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <div key={pkg.name} className="bg-black rounded-3xl border border-cyan-500/20 overflow-hidden shadow-2xl shadow-cyan-500/5">
                <div className="h-52 bg-gradient-to-br from-cyan-500/20 to-blue-500/10" />

                <div className="p-6">
                  <h3 className="text-2xl font-bold">{pkg.name}</h3>
                  <p className="text-4xl font-black text-cyan-400 mt-4">{pkg.price}</p>

                  <ul className="mt-6 space-y-3 text-gray-300 text-sm">
                    {pkg.features.map((feature) => (
                      <li key={feature}>✓ {feature}</li>
                    ))}
                  </ul>

                  <div className="grid grid-cols-2 gap-3 mt-8">
                    <button className="bg-cyan-500 text-black py-3 rounded-xl font-semibold hover:bg-cyan-400">
                      Buy Now
                    </button>

                    <button className="border border-cyan-500 text-cyan-400 py-3 rounded-xl hover:bg-cyan-500/10">
                      Get Quote
                    </button>
                  </div>

                  <a
                    href={pkg.official}
                    target="_blank"
                    className="block text-center mt-4 text-sm text-cyan-400 hover:underline"
                  >
                    View Official Product
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Networking */}
      <section id="networking" className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-black">Networking Solutions</h2>
            <p className="text-gray-400 mt-6 leading-relaxed text-lg">
              Enterprise-grade networking solutions powered by TP-Link Omada and Ubiquiti UniFi.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-10">
              {['Fibre Networking', 'Wireless Bridges', 'Access Points', 'Managed Switches'].map((item) => (
                <div key={item} className="bg-zinc-900 border border-cyan-500/20 rounded-2xl p-5">
                  <p className="font-semibold">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="h-[450px] rounded-3xl bg-gradient-to-br from-cyan-500/20 to-blue-500/10 border border-cyan-500/20" />
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-zinc-950 border-t border-cyan-500/10 py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-black">Let’s Secure Your Business</h2>

          <p className="text-gray-400 mt-6 text-lg">
            Contact TechTycoons today for professional CCTV and networking solutions.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mt-14">
            <div className="bg-black border border-cyan-500/20 rounded-3xl p-8">
              <p className="text-cyan-400 font-bold">Call / WhatsApp</p>
              <p className="text-2xl font-black mt-2">063 003 6221</p>
            </div>

            <div className="bg-black border border-cyan-500/20 rounded-3xl p-8">
              <p className="text-cyan-400 font-bold">Email</p>
              <p className="text-xl font-semibold mt-2">info@techtycoons.co.za</p>
            </div>

            <div className="bg-black border border-cyan-500/20 rounded-3xl p-8">
              <p className="text-cyan-400 font-bold">Coverage</p>
              <p className="text-xl font-semibold mt-2">South Africa</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
