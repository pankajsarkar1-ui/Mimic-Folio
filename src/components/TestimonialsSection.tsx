const testimonials = [
  {
    name: "Rahul Mathur",
    role: "Pre Seed Investor",
    company: "DeVC",
    text: "Jeevanshu heads Product Design at Verak where he brings his deep subject matter expertise in insurance (as a former Actuary) with this desire to increase trust in insurance products in India to the workplace. He's worked on 0-1 problems related to SMB insurance in India - from customer facing journeys (across Web & WhatsApp) to internal Sales tooling. His calm nature & focused approach to design workflows & tools is an incredible value add to our company.",
    highlight:
      "His calm nature & focused approach to design workflows & tools is an incredible value add to our company.",
  },
  {
    name: "Chinmay Agarwal",
    role: "Product Manager",
    company: "AT Kearney",
    text: "Jeevanshu has been an awesome person to work with. He is quite a good designer well versed in UX processes, cognitive biases and Figma.",
    highlight: "His attention to detail is amazing.",
  },
  {
    name: "Sumit Ramani",
    role: "Co-founder",
    company: "ProtectMeWell",
    text: "I bumped into Jeevanshu through Twitter & thought of getting in touch with him given his actuarial background & interest in design. A pretty rare combination indeed.",
    highlight:
      "Jeevanshu designed the defining page of our website & did a fabulous job out of it.",
  },
  {
    name: "Sagar Bhardwaj",
    role: "Senior Product Designer",
    company: "Urban Company",
    text: "Jeevanshu is one of the most professional and creative people I have worked with and known for a long. We also did two workshops as consultants with AT Kearny in which he showed great collaboration, fast ideation, and execution capabilities.",
    highlight:
      "His problem-solving skills are a benchmark of what product designers should aim for.",
  },
  {
    name: "Aparna Sudhakaran",
    role: "Founder",
    company: "Karkhaana - The Art Studio",
    text: "Jeevanshu has helped me realise the logo for my brand by understanding what we do and keeping in mind the aesthetics that will suit the brand. He designed the perfect logo which is not only unique but also in line with everything we had in mind.",
    highlight:
      "Being a creative person, he understood the design point of view & gave good suggestions.",
  },
  {
    name: "Eashan Bajaj",
    role: "Senior Product Manager",
    company: "InsuranceDekho",
    text: "Jeevanshu was the leading product design at Verak where his maturity and calm nature has allowed us to develop a sophisticated customer experience. Not only does he work on the customer facing products but he has also applied his domain knowledge to build superior internal facing tools.",
    highlight:
      "His method of tackling problems in a systemised and composed manner makes him a valuable addition.",
  },
  {
    name: "Abraz",
    role: "Product Designer",
    company: "Headout",
    text: "Jeevanshu is a very talented and hard-working individual, in the time we worked together, he grew tremendously in terms of design knowledge and problem-solving. Has a knack for great visual design and does it with attention to detail.",
    highlight:
      "I admire him for striving to follow his passion and what he loves.",
  },
  {
    name: "Shreya Agarwal",
    role: "Product Designer",
    company: "Cars24",
    text: "I've had the pleasure of working closely with Jeevanshu as a colleague and designer, and I must say, their expertise and helpfulness have been invaluable. He goes above and beyond to share their knowledge and skills.",
    highlight:
      "His willingness to support and guide others truly sets them apart.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="testimonial-card break-inside-avoid bg-card border border-card-border rounded-2xl p-6"
            >
              {testimonial.highlight && (
                <p className="text-foreground font-medium text-base mb-4 leading-relaxed">
                  &ldquo;{testimonial.highlight}&rdquo;
                </p>
              )}

              <p className="text-muted text-sm leading-relaxed mb-6">
                {testimonial.text}
              </p>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-xs font-bold text-white">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-muted">
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
