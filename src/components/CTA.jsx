export default function CTA() {
  return (
    <section className="mx-8 mb-12 bg-blue-600 text-white rounded-2xl px-8 py-12 text-center">
      <h2 className="text-2xl font-bold">Ready to Innovate?</h2>
      <p className="mt-2 text-blue-100 max-w-md mx-auto text-sm">
        Partner with us to build the future of decentralization. Our experts are
        ready to turn your vision into a production-ready solution.
      </p>

      <div className="mt-6 flex justify-center gap-4">
        <button className="bg-white text-blue-600 text-sm px-5 py-2 rounded-lg font-medium">
          Book a Consultation
        </button>
        <button className="border border-white text-white text-sm px-5 py-2 rounded-lg font-medium">
          View Portfolio
        </button>
      </div>
    </section>
  )
}
