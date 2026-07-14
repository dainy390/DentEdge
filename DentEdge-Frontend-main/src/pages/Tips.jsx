import React from "react";

const Tips = () => {
  return (
      <div className=" mx-auto px-6 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 hover:text-green">
            Daily Dental Care Tips
          </h1>
          <p className="text-gray-600  mx-auto">
            Everyone wants to have a great smile, and good oral hygiene is the
            key. Follow these simple yet effective dental care tips to keep your
            teeth healthy and your smile bright.
          </p>
        </div>

        {/* Tips Grid */}
        <div className="gap-8 mb-16">
          {/* Tip 1 */}
          <div className=" rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:scale-105">
            <h2 className="text-xl font-semibold mb-2 text-green">
              1. Proper Brushing
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Brush at least twice a day to prevent acid buildup caused by
              bacteria. If you’re busy, rinse your mouth 2–3 times after meals,
              but never skip brushing at least once a day.
            </p>
          </div>

          {/* Tip 2 */}
          <div className="rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:scale-105">
            <h2 className="text-xl font-semibold mb-2 text-green">
              2. Flossing
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Flossing helps clean areas between your teeth where toothbrush
              bristles can’t reach. Deep cleaning is essential for healthy gums.
            </p>
          </div>

          {/* Tip 3 */}
          <div className="rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:scale-105">
            <h2 className="text-xl font-semibold mb-2 text-green">
              3. Avoid Tobacco
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Avoiding tobacco can protect you from oral cancer, gum disease,
              and many other harmful effects associated with smoking or chewing
              tobacco.
            </p>
          </div>

          {/* Tip 4 */}
          <div className="rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:scale-105">
            <h2 className="text-xl font-semibold mb-2 text-green">
              4. Limit Sodas, Coffee & Alcohol
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Excessive intake of these beverages can lead to tooth decay, gum
              disease, and discoloration of teeth due to high phosphorous
              content.
            </p>
          </div>

          {/* Tip 5 */}
          <div className="rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:scale-105 md:col-span-2">
            <h2 className="text-xl font-semibold mb-2 text-green">
              5. Calcium, Dairy & Vitamins
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Include calcium-rich foods like milk, yogurt, cheese, broccoli,
              and orange juice. Calcium and Vitamin D are vital for strong
              teeth, bones, and healthy gums.
            </p>
          </div>
        </div>

        {/* Footer Message */}
        <div className="text-center mt-16">
          <p className="text-lg font-medium text-gray-700">
            Keep these tips in mind, leave poor oral hygiene behind,
          </p>
          <p className="text-xl font-bold text-green mt-2">
            and enjoy a healthy, confident smile! 😁
          </p>
        </div>
      </div>
  );
};

export default Tips;
