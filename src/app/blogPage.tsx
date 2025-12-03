import { blogs } from "@/data/blogs";
import { CustomContainer } from "@/shared/layout/container";
import type { Blog } from "@/shared/types/blog";
import { NavLink, useParams } from "react-router-dom";

const BlogPage = () => {
  const { id } = useParams();
  const blog: Blog | undefined = blogs.find((blog) => blog.id === Number(id));

  if (!blog) {
    return (
      <div className="flex flex-col gap-4 text-center mt-24">
        <h2 className="text-2xl font-bold">Blog not found</h2>
        <NavLink to="/">
          <button className="bg-[#F3EBFF] text-[#6941C6] font-medium rounded-2xl text-sm px-6 py-2 cursor-pointer">
            Go back
          </button>
        </NavLink>
      </div>
    );
  }

  return (
    <CustomContainer
      variant="containerXS"
      className="flex flex-col gap-4 py-8 mx-auto"
    >
      <div className="flex flex-col">
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-[400px] object-cover rounded-md"
        />
        <p className="text-[#6941C6] text-sm font-semibold mt-5">
          {blog.category}
        </p>
        <h1 className="text-2xl md:text-3xl font-bold mt-2 text-[#101828]">
          {blog.title}
        </h1>

        <div className="flex items-center gap-3 mt-3">
          <img
            src={blog.avatar}
            className="w-10 h-10 rounded-full"
            style={{ backgroundColor: blog.avatarColor }}
          />
          <div className="flex flex-col text-sm">
            <p className="text-[#101828]">{blog.author}</p>
            <p className="text-[#667085]">{blog.date}</p>
          </div>
        </div>

        <p className="text-[#667085] text-base mt-6 leading-relaxed">
          {blog.description}
        </p>

        <p className="text-[#475467] text-base mt-4 leading-relaxed">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus
          ullamcorper felis at arcu fermentum, sed varius nunc aliquam. Integer
          vitae facilisis elit, sed tristique nisi. Suspendisse potenti.
          Curabitur pretium, sem ut dictum mattis, mauris eros sagittis velit,
          vel condimentum odio ex ut velit.
        </p>
      </div>

      <div className="flex w-full justify-center mt-6">
        <NavLink to="/">
          <button className="bg-[#F3EBFF] text-[#6941C6] font-medium rounded-2xl text-sm px-6 py-2 cursor-pointer">
            Back to blogs
          </button>
        </NavLink>
      </div>
    </CustomContainer>
  );
};

export default BlogPage;
