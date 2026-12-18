import { useState } from "react";
import Container from "../common/Container";
import Breadcrumb from "../common/Breadcrumb";

const mapEmbedUrl =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.730387530054!2d90.35857417602313!3d23.756991988521644!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39fe4d43b7bfcf63%3A0x74a8e518b1083e41!2sMohammadpur%20Bus%20Stand!5e0!3m2!1sen!2sbd!4v1797157467586!5m2!1sen!2sbd";

const offices = [
  {
    id: "bangladesh",
    name: "Bangladesh Head Office",
    address: "Mohammadpur Bus Stand, Dhaka, Bangladesh",
    phone: "0196585******",
    email: "orebi@gmail.com",
    hours: "",
  },
  {
    id: "usa",
    name: "USA Office",
    address: "washington",
    phone: "0196585******",
    email: "orebi@gmail.com",
    hours: "",
  },
  {
    id: "uk",
    name: "UK Office",
    address: "England",
    phone: "0196585******",
    email: "orebi@gmail.com",
    hours: "",
  },
];

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [openOffice, setOpenOffice] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!form.message.trim()) newErrors.message = "Message is required";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <Container>
      <Breadcrumb
        title="Contacts"
        path={[{ name: "Home", link: "/" }, { name: "Contacts" }]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-16 pb-24">
        <div>
          <h2 className="text-[32px] font-bold text-[#262626]">
            Fill up a Form
          </h2>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-10 max-w-150 flex flex-col gap-y-8"
          >
            <div>
              <label className="block text-[12px] font-bold text-[#262626]">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name here"
                className={`w-full border-b py-3 text-[14px] outline-none placeholder:text-menuTextC ${
                  errors.name ? "border-red-500" : "border-[#E5E5E5]"
                }`}
              />
              {errors.name && (
                <p className="mt-1 text-[12px] text-red-500">{errors.name}</p>
              )}
            </div>

            <div>
              <label className="block text-[12px] font-bold text-[#262626]">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Your email here"
                className={`w-full border-b py-3 text-[14px] outline-none placeholder:text-menuTextC ${
                  errors.email ? "border-red-500" : "border-[#E5E5E5]"
                }`}
              />
              {errors.email && (
                <p className="mt-1 text-[12px] text-red-500">{errors.email}</p>
              )}
            </div>

            <div>
              <label className="block text-[12px] font-bold text-[#262626]">
                Message
              </label>
              <textarea
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Your message here"
                className={`w-full border-b py-3 text-[14px] outline-none resize-none placeholder:text-menuTextC ${
                  errors.message ? "border-red-500" : "border-[#E5E5E5]"
                }`}
              />
              {errors.message && (
                <p className="mt-1 text-[12px] text-red-500">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="self-start px-12 py-3 bg-[#262626] text-[12px] font-bold text-white hover:bg-black duration-300"
            >
              Post
            </button>
          </form>
        </div>

        <div className="relative w-full min-h-112.5 overflow-hidden">
          <iframe
            src={mapEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 w-full h-full"
            title="Bangladesh Head Office location"
          />

          <div className="absolute left-6 top-6 w-[320px] max-w-[calc(100%-48px)] bg-white shadow-md">
            {offices.map((office) => (
              <div
                key={office.id}
                className="border-b border-[#E5E5E5] last:border-b-0"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenOffice(openOffice === office.id ? null : office.id)
                  }
                  className="w-full flex justify-between items-center px-6 py-5 text-[14px] font-bold text-[#262626] cursor-pointer"
                >
                  {office.name}
                  <span>{openOffice === office.id ? "-" : "+"}</span>
                </button>
                {openOffice === office.id && (
                  <div className="px-6 pb-5 space-y-2 text-[12px] text-menuTextC">
                    {office.address && <p>{office.address}</p>}
                    {office.phone && <p>{office.phone}</p>}
                    {office.email && <p>{office.email}</p>}
                    {office.hours && <p>{office.hours}</p>}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
};

export default Contact;
