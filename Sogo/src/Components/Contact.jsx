function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-100">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">Contact</h2>
        <input
          type="email"
          placeholder="Your email"
          className="p-3 w-full max-w-md border rounded mb-4"
        />
        <br />
        <button className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700">
          Send
        </button>
      </div>
    </section>
  );
}

export default Contact;