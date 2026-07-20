function Services() {
  const services = [
    {
      title: "Business Website",
      desc: "Professional websites for companies and startups."
    },
    {
      title: "Portfolio Website",
      desc: "Personal portfolio for students and professionals."
    },
    {
      title: "E-Commerce Store",
      desc: "Online shopping website with payment integration."
    }
  ];

  return (
    <section className="py-20 px-8 bg-slate-900">
      <h2 className="text-4xl font-bold text-center mb-12">
        Our Services
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {services.map((item, index) => (
          <div
            key={index}
            className="bg-slate-800 p-8 rounded-2xl"
          >
            <h3 className="text-2xl font-bold text-cyan-400">
              {item.title}
            </h3>

            <p className="text-gray-400 mt-4">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
