// src/pages/Contact.tsx
import { useState } from "react"

const Contact = () => {
  const [status, setStatus] = useState("")

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const form = e.currentTarget
    const formData = new FormData(form)

    const response = await fetch("https://formspree.io/f/xeelokad", {
      method: "POST",
      body: formData,
      headers: { Accept: "application/json" }
    })

    if (response.ok) {
      setStatus("Message sent successfully 📩")
      form.reset()
    } else {
      setStatus("Failed to send message ❌")
    }
  }

  return (
    <main className="info-page">
      <section className="info-section">
        <h1>Contact Us</h1>
        <p>📍 Philippines</p>
        <p>📧 dotaquatics@email.com</p>
      </section>

      <section className="info-section">
        <h2>Send a Message</h2>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Your Email" required />
          <textarea name="message" rows={4} placeholder="Your Message" required />
          <button type="submit">Send Message</button>
        </form>

        {status && <p style={{ marginTop: "10px" }}>{status}</p>}
      </section>
    </main>
  )
}

export default Contact