import React from 'react';
import banner from '../assets/HeroCarousel.webp'
import TestimonialCard from '../components/partials/TestimonialCard';

const Testimonials = () => {
  const testimonials = [
    {
      initials: 'ST',
      name: 'Sakshi Tandon',
      role: 'Patient',
      rating: '★★★★★',
      text: 'This is one of the best clinics in Delhi. I had toothache, gum issues and it was paining badly, but a friend recommended this clinic. Everything is well organized, and the treatments are affordable yet satisfactory.',
    },
    {
      initials: 'PG',
      name: 'Priyanka Gautam',
      role: 'Patient',
      rating: '★★★★★',
      text: 'I was looking for a good dental clinic that can offer international quality dental care solutions at reasonable rates and treat painlessly. Dentedge has it all. Equipped with modern instruments. For years, my tooth used to pain a lot, I was taking painkillers, but then a friend suggested visiting this clinic. Within 2 days, I got complete relief. Thank you Dentedge. My whole family and friends visit here and everybody is thankful to Dentedge.',
    },
    {
      initials: 'ST',
      name: 'Suraj Tripathi',
      role: 'Patient',
      rating: '★★★★★',
      text: 'I recently visited Dentedge for root canal treatment. Very satisfied with the staff and dentists. I highly recommend this clinic.',
    },
    {
      initials: 'MR',
      name: 'Muhammad Reyaz',
      role: 'Patient',
      rating: '★★★★★',
      text: 'Dentedge Dental Care clinic is one of the best in Delhi NCR. Very satisfied with the treatment and will recommend to all.',
    },
    {
      initials: 'GA',
      name: 'Gyanendra Sharma',
      role: 'Patient',
      rating: '★★★★★',
      text: 'Visited Dentedge for painful wisdom tooth. Their treatment impressed me and gave relief quickly. Fees are affordable. Highly recommended.',
    },
    {
      initials: 'LA',
      name: 'Lucky Agarwal',
      role: 'Patient',
      rating: '★★★★★',
      text: 'I had been suffering from toothache for 3-4 days. Dr. Archa Bhargava relieved me from the pain professionally. Highly recommended!',
    },
    {
      initials: 'SB',
      name: 'Shallu Bhugra',
      role: 'Patient',
      rating: '★★★★★',
      text: 'I booked my appointment via Practo. Dentedge lived up to my expectations. The dentists are excellent. I recommend this clinic.',
    },
    {
      initials: 'SM',
      name: 'Shashank Mehrotra',
      role: 'Patient',
      rating: '★★★★★',
      text: 'Very satisfied with Dr. Archa Bhargava. Visited for dentures. Everything was good but minor improvements can be made.',
    },
    {
      initials: 'PY',
      name: 'Preeti Yadav',
      role: 'Patient',
      rating: '★★★★★',
      text: 'Visited for toothache. Truly satisfied with the treatment provided by Dentedge Dental Care team.',
    },
    {
      initials: 'AV',
      name: 'Ankit Verma',
      role: 'Patient',
      rating: '★★★★★',
      text: 'Excellent clinic with modern equipment. The staff is very friendly and professional. Highly recommended!',
    },
    {
      initials: 'RS',
      name: 'Riya Sharma',
      role: 'Patient',
      rating: '★★★★★',
      text: 'The clinic is clean and well-organized. The dentists are skilled and ensure painless treatment. Loved my experience!',
    },
    {
      initials: 'AS',
      name: 'Aditya Singh',
      role: 'Patient',
      rating: '★★★★★',
      text: 'I visited for braces consultation. Very professional and patient staff. The treatment plan was clearly explained.',
    },
  ];

  return (
    <div>
      <img src={banner} alt="Testimonials Banner" className="h-[550px] w-full mb-12" />

      <div className=" mx-auto px-6 py-16">
        <h1 className="text-3xl font-bold text-center mb-12">Testimonials</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <TestimonialCard key={idx} {...t} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
