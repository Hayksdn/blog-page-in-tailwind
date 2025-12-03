import { useState } from "react";
import { CustomContainer } from "@/shared/layout/container";
import { blogs } from "@/data/blogs";
import ArrowIcon from "@/shared/assets/icons/arrow";
import { NavLink } from "react-router-dom";
import type { Blog } from "@/shared/types/blog";
import ArrowDownIcon from "@/shared/assets/icons/arrowDown";

interface BlogSectionProps {
  searchTerm: string;
}

const BlogSection = ({ searchTerm }: BlogSectionProps) => {
  const [visibleCount, setVisibleCount] = useState(6);

  const filteredBlogs: Blog[] = searchTerm
    ? blogs.filter((blog) =>
        (blog.title + blog.description + blog.author)
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
      )
    : blogs;

  const visibleBlogs = filteredBlogs.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 3);
  };

  const allLoaded = visibleCount >= filteredBlogs.length;

  return (
    <CustomContainer
      variant="container"
      className="flex flex-col gap-4 mb-4 mx-auto"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleBlogs.map((blog) => (
          <div
            key={blog.id}
            className="flex flex-col gap-8 p-6 pb-8 shadow-[0_4px_6px_-2px_rgba(16,24,40,0.03),0_12px_16px_-4px_rgba(16,24,40,0.08)]"
          >
            <div>
              <img src={blog.image} alt={blog.title} className="w-full" />
            </div>

            <div className="flex flex-col gap-3">
              <span className="text-[#6941C6] font-semibold text-sm">
                {blog.category}
              </span>

              <div className="flex flex-col gap-3">
                <div className="relative">
                  <h2 className="text-[#101828] font-semibold text-xl md:max-w-[300px] max-w-[250px]">
                    {blog.title}
                  </h2>
                  <NavLink
                    to={`/blog/${blog.id}`}
                    className="absolute top-2.5 right-0"
                  >
                    <ArrowIcon />
                  </NavLink>
                </div>
                <p className="text-[#667085] text-base">{blog.description}</p>
              </div>
            </div>

            <div className="flex flex-row gap-3 items-center">
              <img
                src={blog.avatar}
                alt={blog.author}
                className="w-10 h-10 rounded-full"
                style={{ backgroundColor: blog.avatarColor }}
              />
              <div className="flex flex-col text-sm">
                <span className="text-[#101828]">{blog.author}</span>
                <span className="text-[#667085]">{blog.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {!allLoaded && (
        <div className="w-full flex justify-center mt-4">
          <button
            onClick={handleLoadMore}
            className="flex items-center gap-2 text-[#6941C6] bg-[#F3EBFF] text-sm font-medium rounded-xl w-fit px-6 py-3 cursor-pointer"
          >
            <ArrowDownIcon />
            Load More
          </button>
        </div>
      )}
    </CustomContainer>
  );
};

export default BlogSection;
