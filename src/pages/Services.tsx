// src/pages/Services.tsx
import { useState } from "react"

const Services = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <main className="info-page">
      <section className="info-section">
        <h1>Our Services</h1>
        <p>We provide more than just fish — we help you succeed in fish keeping.</p>
      </section>

      <section className="info-section">
        <div className="service-item">
          <strong>🐠 Live Fish Sales</strong>
          <div className="service-desc">
            We specialize in providing healthy, carefully selected fish.
          </div>
        </div>

        <div className="service-item">
          <strong>🧪 Aquarium Setup Guidance</strong>
          <div className="service-desc">
            We guide you through tank selection and water cycling.
          </div>
        </div>

        <div className="service-item">
          <strong>📘 Fish Care Consultation</strong>
          <div className="service-desc">
            Personalized fish care advice for beginners and advanced aquarists.
          </div>
        </div>
      </section>

      <section className="info-section">
        <h2>FAQ</h2>

        {[
          {
            question: "Do you ship nationwide?",
            answer: "Shipping is available in selected locations."
          },
          {
            question: "Are the fish healthy?",
            answer: "Yes. All fish are conditioned before selling."
          },
          {
            question: "Can beginners buy from you?",
            answer: "Absolutely. We guide beginners."
          }
        ].map((faq, index) => (
          <div
            key={index}
            className="faq-item"
            onClick={() => toggleFAQ(index)}
          >
            <strong>{faq.question}</strong>
            <div
              className="faq-answer"
              style={{
                maxHeight: openIndex === index ? "200px" : "0px"
              }}
            >
              {faq.answer}
            </div>
          </div>
        ))}
      </section>
    </main>
  )
}

export default Services