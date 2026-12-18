import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Container from "../common/Container";
import Breadcrumb from "../common/Breadcrumb";
import Input from "../common/input";
import useAuth from "../../hooks/useAuth";

const initialForm = {
  email: "",
  password: "",
};

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const redirectTo = location.state?.from || "/my account";

  const validate = () => {
    const newErrors = {};
    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!form.password) {
      newErrors.password = "Password is required";
    }
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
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
      await login({ email: form.email, password: form.password });
      navigate(redirectTo, { replace: true });
    } catch (error) {
      setSubmitError(
        error.response?.data?.message ||
          "Login failed. Please check your email and password.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container>
      <Breadcrumb
        title="Login"
        path={[{ name: "Home", link: "/" }, { name: "Login" }]}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-16 pb-24">
        <div>
          <h2 className="text-[32px] font-bold text-[#262626]">
            Returning Customer
          </h2>

          <form onSubmit={handleSubmit} noValidate className="mt-10">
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
              label="Password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              error={errors.password}
              required
              placeholder="Password"
              className="mt-6"
            />

            {submitError && (
              <p className="mt-6 text-[14px] text-red-500">{submitError}</p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-10 px-12 py-3 border border-[#262626] text-[12px] font-bold text-[#262626] hover:bg-[#262626] hover:text-white duration-300 disabled:opacity-60"
            >
              {isSubmitting ? "Logging in..." : "Log in"}
            </button>
          </form>
        </div>

        <div>
          <h2 className="text-[32px] font-bold text-[#262626]">New Customer</h2>
          <p className="mt-6 text-[16px] leading-7 text-menuTextC">
            Create an account to track orders, save your details, and check out
            faster.
          </p>
          <Link
            to="/signup"
            className="inline-block mt-10 px-12 py-3 bg-[#262626] text-[12px] font-bold text-white hover:bg-black duration-300"
          >
            Create Account
          </Link>
        </div>
      </div>
    </Container>
  );
};

export default Login;
