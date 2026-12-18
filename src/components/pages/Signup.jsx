import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Container from "../common/Container";
import Breadcrumb from "../common/Breadcrumb";
import Input from "../common/input";
import authService from "../../services/authService";

const countries = ["Bangladesh", "USA", "UK"];

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  telephone: "",
  address1: "",
  address2: "",
  city: "",
  postCode: "",
  country: "",
  region: "",
  password: "",
  confirmPassword: "",
  newsletter: "no",
  agreePrivacy: false,
};

const requiredFields = [
  "firstName",
  "lastName",
  "email",
  "telephone",
  "address1",
  "city",
  "postCode",
  "country",
  "password",
  "confirmPassword",
];

const Signup = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};

    requiredFields.forEach((field) => {
      if (!String(form[field]).trim()) {
        newErrors[field] = "This field is required";
      }
    });

    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (form.password && form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (form.confirmPassword && form.password !== form.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (!form.agreePrivacy) {
      newErrors.agreePrivacy = "Please accept the privacy policy";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitError("");
    setIsSubmitting(true);

    try {
      await authService.register({
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        telephone: form.telephone,
        password: form.password,
        newsletter: form.newsletter === "yes",
        address: {
          line1: form.address1,
          line2: form.address2,
          city: form.city,
          postCode: form.postCode,
          country: form.country,
          region: form.region,
        },
      });

      navigate("/login", { replace: true });
    } catch (error) {
      setSubmitError(
        error.response?.data?.message ||
          "Registration failed. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container>
      <Breadcrumb
        title="Sign up"
        path={[{ name: "Home", link: "/" }, { name: "Sign up" }]}
      />

      <form onSubmit={handleSubmit} noValidate className="pb-24">
        <h2 className="text-[32px] font-bold text-[#262626]">
          Your Personal Details
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 max-w-225 mt-8">
          <Input
            label="First Name"
            name="firstName"
            value={form.firstName}
            onChange={handleChange}
            error={errors.firstName}
            required
            placeholder="First Name"
          />
          <Input
            label="Last Name"
            name="lastName"
            value={form.lastName}
            onChange={handleChange}
            error={errors.lastName}
            required
            placeholder="Last Name"
          />
          <Input
            label="Email address"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            error={errors.email}
            required
            placeholder="company@domain.com"
          />
          <Input
            label="Telephone"
            name="telephone"
            type="tel"
            value={form.telephone}
            onChange={handleChange}
            error={errors.telephone}
            required
            placeholder="Your phone number"
          />
        </div>

        <h2 className="mt-16 text-[32px] font-bold text-[#262626]">
          New Customer
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 max-w-225 mt-8">
          <Input
            label="Address 1"
            name="address1"
            value={form.address1}
            onChange={handleChange}
            error={errors.address1}
            required
            placeholder="House number and street name"
          />
          <Input
            label="Address 2"
            name="address2"
            value={form.address2}
            onChange={handleChange}
            placeholder="Apartment, suite, unit etc."
          />
          <Input
            label="City"
            name="city"
            value={form.city}
            onChange={handleChange}
            error={errors.city}
            required
            placeholder="Your city"
          />
          <Input
            label="Post Code"
            name="postCode"
            value={form.postCode}
            onChange={handleChange}
            error={errors.postCode}
            required
            placeholder="Post Code"
          />

          <div className="mt-6">
            <label
              htmlFor="country"
              className="block text-[14px] font-bold text-[#262626]"
            >
              Country <span>*</span>
            </label>
            <select
              id="country"
              name="country"
              value={form.country}
              onChange={handleChange}
              className={`w-full border-b py-3 text-[14px] bg-white outline-none ${
                errors.country ? "border-red-500" : "border-[#E5E5E5]"
              }`}
            >
              <option value="">Please select</option>
              {countries.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
            {errors.country && (
              <p className="mt-1 text-[12px] text-red-500">{errors.country}</p>
            )}
          </div>

          <Input
            label="Region/State"
            name="region"
            value={form.region}
            onChange={handleChange}
            placeholder="Region or state"
            className="mt-6"
          />
        </div>

        <h2 className="mt-16 text-[32px] font-bold text-[#262626]">
          Your Password
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 max-w-225 mt-8">
          <Input
            label="Password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            error={errors.password}
            required
            placeholder="Password"
          />
          <Input
            label="Repeat Password"
            name="confirmPassword"
            type="password"
            value={form.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
            required
            placeholder="Repeat password"
          />
        </div>

        <div className="mt-12 space-y-5 text-[14px] text-menuTextC">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <span className="font-bold text-[#262626]">
              Subscribe Newsletter
            </span>
            <label className="flex items-center gap-x-2 cursor-pointer">
              <input
                type="radio"
                name="newsletter"
                value="yes"
                checked={form.newsletter === "yes"}
                onChange={handleChange}
              />
              Yes
            </label>
            <label className="flex items-center gap-x-2 cursor-pointer">
              <input
                type="radio"
                name="newsletter"
                value="no"
                checked={form.newsletter === "no"}
                onChange={handleChange}
              />
              No
            </label>
          </div>

          <div>
            <label className="flex items-center gap-x-3 cursor-pointer">
              <input
                type="checkbox"
                name="agreePrivacy"
                checked={form.agreePrivacy}
                onChange={handleChange}
              />
              I have read and agree to the Privacy Policy
            </label>
            {errors.agreePrivacy && (
              <p className="mt-1 text-[12px] text-red-500">
                {errors.agreePrivacy}
              </p>
            )}
          </div>
        </div>

        {submitError && (
          <p className="mt-8 text-[14px] text-red-500">{submitError}</p>
        )}

        <div className="flex flex-wrap items-center gap-x-6 gap-y-4 mt-10">
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-12 py-3 bg-[#262626] text-[12px] font-bold text-white hover:bg-black duration-300 disabled:opacity-60"
          >
            {isSubmitting ? "Registering..." : "Register"}
          </button>
          <Link
            to="/login"
            className="text-[14px] text-menuTextC hover:text-black"
          >
            Already have an account? Log in
          </Link>
        </div>
      </form>
    </Container>
  );
};

export default Signup;
