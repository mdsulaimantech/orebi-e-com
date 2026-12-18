import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaXmark } from "react-icons/fa6";
import Container from "../common/Container";
import Breadcrumb from "../common/Breadcrumb";
import Image from "../common/Image";
import useCart from "../../hooks/useCart";
import useAuth from "../../hooks/useAuth";
import orderService from "../../services/orderService";

const SHIPPING_FEE = 10;
const countries = ["Bangladesh", "USA", "UK"];

const breadcrumbPath = [
  { name: "Home", link: "/" },
  { name: "Cart", link: "/cart" },
  { name: "Checkout" },
];

const initialForm = {
  firstName: "",
  lastName: "",
  company: "",
  country: "",
  street: "",
  apartment: "",
  city: "",
  county: "",
  postCode: "",
  phone: "",
  email: "",
  notes: "",
  paymentMethod: "bank",
};

const requiredFields = [
  "firstName",
  "lastName",
  "country",
  "street",
  "city",
  "postCode",
  "phone",
  "email",
];

const validate = (form) => {
  const errors = {};
  requiredFields.forEach((field) => {
    if (!form[field].trim()) {
      errors[field] = "This field is required";
    }
  });
  if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) {
    errors.email = "Enter a valid email address";
  }
  return errors;
};

const getUserDefaults = (user) => {
  if (!user) return {};
  const [firstName = "", ...rest] = (user.name || "").split(" ");
  return {
    firstName,
    lastName: rest.join(" "),
    email: user.email || "",
  };
};

const InputField = ({
  label,
  name,
  value,
  onChange,
  error,
  required = false,
  type = "text",
  placeholder = "",
}) => {
  return (
    <div className="mt-6">
      {label && (
        <label
          htmlFor={name}
          className="block text-[14px] font-bold text-[#262626]"
        >
          {label} {required && <span>*</span>}
        </label>
      )}
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full border-b py-3 text-[14px] outline-none placeholder:text-menuTextC ${
          error ? "border-red-500" : "border-[#E5E5E5]"
        }`}
      />
      {error && <p className="mt-1 text-[12px] text-red-500">{error}</p>}
    </div>
  );
};

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, updateQuantity, removeFromCart, clearCart, totalPrice } =
    useCart();
  const { user } = useAuth();

  const [form, setForm] = useState(() => ({
    ...initialForm,
    ...getUserDefaults(user),
  }));
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const grandTotal = totalPrice + SHIPPING_FEE;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitError("");
    setIsSubmitting(true);

    try {
      await orderService.createOrder({
        items: cartItems.map((item) => ({
          product: item._id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
        })),
        billing: {
          firstName: form.firstName,
          lastName: form.lastName,
          company: form.company,
          country: form.country,
          street: form.street,
          apartment: form.apartment,
          city: form.city,
          county: form.county,
          postCode: form.postCode,
          phone: form.phone,
          email: form.email,
        },
        notes: form.notes,
        paymentMethod: form.paymentMethod,
        subtotal: totalPrice,
        shippingFee: SHIPPING_FEE,
        total: grandTotal,
      });

      clearCart();
      navigate("/", { state: { orderSuccess: true } });
    } catch (error) {
      setSubmitError(
        error.response?.data?.message ||
          "Order could not be placed. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <Container>
        <Breadcrumb title="Checkout" path={breadcrumbPath} />
        <div className="text-center py-24">
          <p className="text-[16px] text-menuTextC">Your cart is empty</p>
          <Link
            to="/shop"
            className="inline-flex items-center justify-center mt-8 px-10 py-3 bg-[#262626] text-white text-[12px] font-bold hover:bg-black duration-300"
          >
            Continue Shopping
          </Link>
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <Breadcrumb title="Checkout" path={breadcrumbPath} />

      <div className="pb-24">
        <div className="hidden md:grid grid-cols-[2fr_1fr_1fr_1fr] gap-x-6 bg-[#F5F5F3] px-6 py-5 text-[14px] font-bold text-[#262626]">
          <p>Product</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
        </div>

        <div>
          {cartItems.map((item) => (
            <div
              key={item._id}
              className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] gap-x-6 gap-y-4 items-center px-6 py-6 border-b border-[#E5E5E5]"
            >
              <div className="flex items-center gap-x-5">
                <button
                  type="button"
                  onClick={() => removeFromCart(item._id)}
                  className="shrink-0 w-6 h-6 flex justify-center items-center text-[14px] text-[#262626] cursor-pointer"
                  aria-label="Remove item"
                >
                  <FaXmark />
                </button>
                <Image
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 object-cover bg-[#F5F5F3]"
                />
                <h3 className="text-[14px] font-bold text-[#262626]">
                  {item.name}
                </h3>
              </div>

              <p className="text-[14px] text-[#262626]">
                <span className="md:hidden font-bold mr-2">Price:</span>$
                {Number(item.price).toFixed(2)}
              </p>

              <div className="flex items-center border border-[#E5E5E5] w-fit text-[14px]">
                <button
                  type="button"
                  onClick={() => updateQuantity(item._id, item.quantity - 1)}
                  className="w-9 h-9 hover:bg-[#F5F5F3]"
                >
                  -
                </button>
                <span className="w-9 h-9 flex justify-center items-center">
                  {item.quantity}
                </span>
                <button
                  type="button"
                  onClick={() => updateQuantity(item._id, item.quantity + 1)}
                  className="w-9 h-9 hover:bg-[#F5F5F3]"
                >
                  +
                </button>
              </div>

              <p className="text-[14px] font-bold text-[#262626]">
                <span className="md:hidden font-bold mr-2">Total:</span>$
                {(Number(item.price) * item.quantity).toFixed(2)}
              </p>
            </div>
          ))}
        </div>

        <div className="flex justify-end mt-12">
          <div className="w-full max-w-105 border border-[#E5E5E5] p-8">
            <h3 className="text-[18px] font-bold text-[#262626] pb-5 border-b border-[#E5E5E5]">
              Cart totals
            </h3>

            <div className="flex justify-between py-4 border-b border-[#E5E5E5] text-[14px]">
              <span className="font-bold text-[#262626]">Subtotal</span>
              <span className="text-menuTextC">${totalPrice.toFixed(2)}</span>
            </div>

            <div className="flex justify-between py-4 border-b border-[#E5E5E5] text-[14px]">
              <span className="font-bold text-[#262626]">Shipping</span>
              <span className="text-menuTextC">${SHIPPING_FEE.toFixed(2)}</span>
            </div>

            <div className="flex justify-between py-4 text-[14px]">
              <span className="font-bold text-[#262626]">Total</span>
              <span className="text-menuTextC">${grandTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <p className="flex justify-end mt-4 text-[14px] text-menuTextC">
          Have a coupon?
          <span className="ml-1 underline cursor-pointer text-[#262626]">
            Click here
          </span>
          to enter your code
        </p>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="max-w-175 mt-16"
        >
          <h3 className="text-[24px] font-bold text-[#262626]">
            Billing Details
          </h3>

          <div className="grid md:grid-cols-2 gap-x-8">
            <InputField
              label="First Name"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              error={errors.firstName}
              required
              placeholder="First Name"
            />
            <InputField
              label="Last Name"
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              error={errors.lastName}
              required
              placeholder="Last Name"
            />
          </div>

          <InputField
            label="Company Name (optional)"
            name="company"
            value={form.company}
            onChange={handleChange}
            placeholder="Company Name"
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

          <InputField
            label="Street Address *"
            name="street"
            value={form.street}
            onChange={handleChange}
            error={errors.street}
            required
            placeholder="House number and street name"
          />
          <InputField
            name="apartment"
            value={form.apartment}
            onChange={handleChange}
            placeholder="Apartment, suite, unit etc. (optional)"
          />

          <InputField
            label="Town/City"
            name="city"
            value={form.city}
            onChange={handleChange}
            error={errors.city}
            required
            placeholder="Town/City"
          />
          <InputField
            label="County (optional)"
            name="county"
            value={form.county}
            onChange={handleChange}
            placeholder="County"
          />
          <InputField
            label="Post Code"
            name="postCode"
            value={form.postCode}
            onChange={handleChange}
            error={errors.postCode}
            required
            placeholder="Post Code"
          />
          <InputField
            label="Phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            error={errors.phone}
            required
            placeholder="Phone"
          />
          <InputField
            label="Email Address"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            error={errors.email}
            required
            placeholder="Email"
          />

          <h3 className="mt-16 text-[24px] font-bold text-[#262626]">
            Additional Information
          </h3>
          <div className="mt-6">
            <label
              htmlFor="notes"
              className="block text-[14px] font-bold text-[#262626]"
            >
              Other Notes (optional)
            </label>
            <textarea
              id="notes"
              name="notes"
              rows={4}
              value={form.notes}
              onChange={handleChange}
              placeholder="Notes about your order, e.g. special notes for delivery"
              className="w-full border-b border-[#E5E5E5] py-3 text-[14px] outline-none resize-none placeholder:text-menuTextC"
            />
          </div>

          <h3 className="mt-16 text-[24px] font-bold text-[#262626]">
            Your Order
          </h3>
          <div className="mt-6 border border-[#E5E5E5] text-[14px]">
            <div className="flex justify-between px-6 py-4 bg-[#F5F5F3] border-b border-[#E5E5E5] font-bold text-[#262626]">
              <span>Product</span>
              <span>Total</span>
            </div>
            {cartItems.map((item) => (
              <div
                key={item._id}
                className="flex justify-between px-6 py-4 border-b border-[#E5E5E5]"
              >
                <span className="text-[#262626]">
                  {item.name} x {item.quantity}
                </span>
                <span className="text-menuTextC">
                  ${(Number(item.price) * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
            <div className="flex justify-between px-6 py-4 border-b border-[#E5E5E5]">
              <span className="font-bold text-[#262626]">Subtotal</span>
              <span className="text-menuTextC">${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between px-6 py-4 border-b border-[#E5E5E5]">
              <span className="font-bold text-[#262626]">Shipping</span>
              <span className="text-menuTextC">${SHIPPING_FEE.toFixed(2)}</span>
            </div>
            <div className="flex justify-between px-6 py-4">
              <span className="font-bold text-[#262626]">Total</span>
              <span className="text-menuTextC">${grandTotal.toFixed(2)}</span>
            </div>
          </div>

          <div className="mt-10 space-y-5 text-[14px]">
            <label className="flex items-center gap-x-3 cursor-pointer font-bold text-[#262626]">
              <input
                type="radio"
                name="paymentMethod"
                value="bank"
                checked={form.paymentMethod === "bank"}
                onChange={handleChange}
              />
              Bank
            </label>
            {form.paymentMethod === "bank" && (
              <p className="bg-[#F5F5F3] p-5 text-menuTextC">
                Pay via Bank; you can pay with your credit card if you don't
                have a Bank account.
              </p>
            )}
            <label className="flex items-center gap-x-3 cursor-pointer font-bold text-[#262626]">
              <input
                type="radio"
                name="paymentMethod"
                value="bank2"
                checked={form.paymentMethod === "bank2"}
                onChange={handleChange}
              />
              Bank 2
            </label>
          </div>

          <p className="mt-8 text-[14px] text-menuTextC">
            Your personal data will be used to process your order, support your
            experience throughout this website, and for other purposes described
            in our{" "}
            <span className="underline text-[#262626]">privacy policy</span>.
          </p>

          {submitError && (
            <p className="mt-6 text-[14px] text-red-500">{submitError}</p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-8 px-10 py-4 bg-[#262626] text-white text-[12px] font-bold hover:bg-black duration-300 disabled:opacity-60"
          >
            {isSubmitting ? "Processing..." : "Proceed to Bank"}
          </button>
        </form>
      </div>
    </Container>
  );
};

export default Checkout;
