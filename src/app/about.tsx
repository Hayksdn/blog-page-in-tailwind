import { CustomContainer } from "@/shared/layout/container";

const team = [
  {
    name: "Olivia Rhye",
    role: "Lead Designer",
    avatar: "/src/shared/assets/images/avatar1.png",
  },
  {
    name: "Phoenix Baker",
    role: "Product Manager",
    avatar: "/src/shared/assets/images/avatar2.png",
  },
  {
    name: "Lana Steiner",
    role: "Software Engineer",
    avatar: "/src/shared/assets/images/avatar3.png",
  },
];

const About = () => {
  return (
    <div className="bg-[#F9F5FF] py-16">
      <CustomContainer
        variant="containerXS"
        className="flex flex-col gap-10 mx-auto text-center md:text-left"
      >
        <div className="flex flex-col gap-4 items-center md:items-start">
          <h2 className="text-2xl md:text-3xl font-semibold text-[#101828]">
            About Us
          </h2>
          <p className="text-[#667085] max-w-[700px]">
            Welcome to our blog — where design, product, and engineering come
            together to inspire better digital experiences. We share insights,
            tutorials, and ideas to help creative professionals grow and build
            meaningful products.
          </p>
        </div>

        <div className="flex flex-col gap-2 items-center md:items-start max-w-[700px]">
          <h3 className="text-xl font-semibold text-[#101828]">Our Mission</h3>
          <p className="text-[#667085]">
            We believe learning should be simple, accessible, and inspiring. Our
            goal is to bridge creativity and technology through educational
            content and practical insights.
          </p>
        </div>

        <div className="flex flex-col gap-6 w-full">
          <h3 className="text-xl font-semibold text-[#101828] text-center md:text-left">
            Meet the Team
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center md:justify-items-start">
            {team.map((member) => (
              <div
                key={member.name}
                className="flex flex-col items-center bg-white p-6 rounded-xl shadow-md w-full max-w-[250px]"
              >
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-[200px] h-[200px] rounded-full"
                />
                <h4 className="font-bold mt-4">{member.name}</h4>
                <p className="text-gray-500">{member.role}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-[#667085] max-w-[700px] text-center md:text-left">
          We're excited to share our journey with you — and hope our content
          helps you grow, build, and get inspired.
        </p>
      </CustomContainer>
    </div>
  );
};

export default About;
