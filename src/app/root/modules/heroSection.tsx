import SearchIcon from "@/shared/assets/icons/search";
interface HeroSectionProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
}

const HeroSection = ({ searchTerm, setSearchTerm }: HeroSectionProps) => {
  return (
    <div className="w-full flex flex-col items-center gap-[1.4rem] bg-[#F9F5FF] py-8">
      <button className="text-[#6941C6] bg-[#F3EBFF] w-fit p-[0.3rem] px-[0.8rem]  text-sm font-medium rounded-2xl cursor-pointer">
        Our blog
      </button>

      <p className="text-[#42307D] font-semibold text-center text-[28px] sm:text-[32px] md:text-[48px]">
        Resources and insights
      </p>

      <p className="text-[#6941C6] text-center max-w-[90%] sm:max-w-[80%] md:max-w-[600px]">
        The latest industry news, interviews, technologies, and resources.
      </p>

      <div className="flex">
        <div className="relative w-[90%] sm:w-[80%] md:w-[320px] ">
          <SearchIcon className="absolute top-[13px] left-3 w-4 h-4" />
          <input
            type="text"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full border border-[#D0D5DD] text-[#667085] rounded-md pl-10 pr-3 py-2 focus:outline-none "
          />
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
