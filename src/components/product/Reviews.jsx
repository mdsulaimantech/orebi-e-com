import { FaStar } from "react-icons/fa";

const Reviews = ({ reviews }) => {
  return (
    <div>
      <p className="text-[12px] text-menuTextC">
        {reviews.length} review for Product
      </p>

      <div className="mt-8">
        {reviews.map((review) => (
          <div key={review.id} className="pb-8 border-b border-[#E5E5E5]">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-x-3">
                <h4 className="text-[14px] font-bold text-[#262626]">
                  {review.name}
                </h4>
                <div className="flex text-[10px] text-[#F3B71D]">
                  {Array.from({ length: review.rating }).map((_, index) => (
                    <FaStar key={index} />
                  ))}
                </div>
              </div>
              <span className="text-[12px] text-menuTextC">{review.date}</span>
            </div>
            <p className="mt-4 text-[14px] text-menuTextC">{review.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-12">
        <h3 className="text-[16px] font-bold text-[#262626]">Add a Review</h3>

        <form className="mt-8 max-w-150 flex flex-col gap-y-8">
          <div>
            <label className="block text-[12px] font-bold text-[#262626]">
              Name
            </label>
            <input
              type="text"
              placeholder="Your name here"
              className="w-full border-b border-[#E5E5E5] py-3 text-[14px] outline-none placeholder:text-menuTextC"
            />
          </div>

          <div>
            <label className="block text-[12px] font-bold text-[#262626]">
              Email
            </label>
            <input
              type="email"
              placeholder="Your email here"
              className="w-full border-b border-[#E5E5E5] py-3 text-[14px] outline-none placeholder:text-menuTextC"
            />
          </div>

          <div>
            <label className="block text-[12px] font-bold text-[#262626]">
              Review
            </label>
            <textarea
              rows={4}
              placeholder="Your review here"
              className="w-full border-b border-[#E5E5E5] py-3 text-[14px] outline-none resize-none placeholder:text-menuTextC"
            />
          </div>

          <button
            type="button"
            className="self-start px-12 py-3 bg-[#262626] text-[12px] font-bold text-white hover:bg-black duration-300"
          >
            Post
          </button>
        </form>
      </div>
    </div>
  );
};

export default Reviews;
