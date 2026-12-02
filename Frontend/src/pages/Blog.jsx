
import React, { useState, useEffect } from "react";
import
  {
    ShieldCheck,
    Eye,
    Heart,
    MessageCircle,
    ChevronLeft,
    ChevronRight,
    ArrowLeft,
    CalendarDays,
  } from "lucide-react";
import { Link, useParams } from "react-router-dom";

export default function Blog()
{
  const { id } = useParams();
  const [activeCategory, setActiveCategory] = useState("All");
  const [likedPosts, setLikedPosts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() =>
  {
    setCurrentPage(1);
  }, [activeCategory]);

  useEffect(() =>
  {
    if (id && window.location.hash === "#comments") {
      document.getElementById("comments")?.scrollIntoView({ block: "start" });
    }
  }, [id]);

  const postsPerPage = 6;

  const categories = [
    "All",
    "Healthcare Technology",
    "Data Analysis",
    "Web and Branding",
    "Technology Trends",
  ];

  const posts = [
    {
      id: 1,
      title: "Future of Smart Cities",
      author: "Samya Saleem Siddique",
      category: "Technology Trends",
      views: "03",
      image: "/blog/01-future-smart-cities.webp",
      description:
        "Future of Smart Cities and Technology: How Innovation Transforms Urban Living Introduction read more...",
    },
    {
      id: 2,
      title: "Website Development",
      author: "Poonam Tiwari",
      category: "Web and Branding",
      views: "23",
      image: "/blog/02-website-development.webp",
      description:
        "Future of Smart Cities and Technology: How Innovation Transforms Urban Living Introduction read more...",
    },
    {
      id: 3,
      title: "Future of Smart Cities",
      author: "Samya Saleem Siddique",
      category: "Technology Trends",
      views: "03",
      image: "/blog/03-smart-city-technology.webp",
      description:
        "Future of Smart Cities and Technology: How Innovation Transforms Urban Living Introduction read more...",
    },

    {
      id: 4,
      title: "How Artificial Intelligence Is Transforming Businesses",
      author: "AI Knots Editorial",
      category: "Technology Trends",
      views: "128",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900",
      description:
        "Discover how artificial intelligence is transforming modern businesses through automation, intelligent decision-making, and innovative digital solutions.",
    },
    {
      id: 5,
      title: "The Future of Healthcare Technology",
      author: "Dr. Ananya Sharma",
      category: "Healthcare Technology",
      views: "96",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900",
      description:
        "Explore how digital healthcare platforms, AI-powered diagnostics, and modern technology are improving patient care and healthcare accessibility.",
    },
    {
      id: 6,
      title: "Data Analytics: Turning Information Into Business Growth",
      author: "Rahul Verma",
      category: "Data Analysis",
      views: "214",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900",
      description:
        "Learn how businesses use data analytics, visual dashboards, and actionable insights to make smarter decisions and improve overall performance.",
    },
    {
      id: 7,
      title: "Why Every Business Needs a Professional Website",
      author: "Poonam Tiwari",
      category: "Web and Branding",
      views: "185",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900",
      description:
        "Understand the importance of professional website development, responsive design, and strong digital branding in building customer trust.",
    },
    {
      id: 8,
      title: "Cybersecurity Challenges in the Digital World",
      author: "AI Knots Security Team",
      category: "Technology Trends",
      views: "342",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=900",
      description:
        "Explore modern cybersecurity threats, data protection strategies, and essential security practices to protect businesses from digital risks.",
    },
    {
      id: 9,
      title: "How Cloud Computing Is Changing Modern IT",
      author: "Engineering Team",
      category: "Technology Trends",
      views: "157",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=900",
      description:
        "Discover how cloud computing helps organizations improve scalability, reduce infrastructure costs, and build flexible digital environments.",
    },
    {
      id: 10,
      title: "The Power of Digital Branding for Growing Businesses",
      author: "Marketing Team",
      category: "Web and Branding",
      views: "89",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=900",
      description:
        "Learn how consistent branding, creative design, and strategic digital communication help businesses build recognition and customer loyalty.",
    },
    {
      id: 11,
      title: "Big Data and Its Impact on Business Decisions",
      author: "Rahul Verma",
      category: "Data Analysis",
      views: "276",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900",
      description:
        "Understand how big data, predictive analytics, and business intelligence help organizations identify opportunities and make informed decisions.",
    },
    {
      id: 12,
      title: "Telemedicine: The Next Generation of Healthcare",
      author: "Healthcare Research Team",
      category: "Healthcare Technology",
      views: "143",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=900",
      description:
        "Explore how telemedicine and digital healthcare platforms are making medical consultations more accessible, convenient, and efficient.",
    },
    {
      id: 13,
      title: "Modern UI/UX Design Trends for Better User Experiences",
      author: "Creative Design Team",
      category: "Web and Branding",
      views: "198",
      image: "https://images.unsplash.com/photo-1559028006-448665bd7c7f?w=900",
      description:
        "Discover modern UI/UX design principles, user-centered interfaces, and interactive experiences that make digital products more engaging.",
    },
    {
      id: 14,
      title: "Smart Technology and the Rise of Connected Cities",
      author: "Samya Saleem Siddique",
      category: "Technology Trends",
      views: "321",
      image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=900",
      description:
        "Discover how IoT, smart infrastructure, and connected technologies are transforming urban environments into more efficient and sustainable cities.",
    },
    {
      id: 15,
      title: "Predictive Analytics: Making Smarter Business Decisions",
      author: "Data Research Team",
      category: "Data Analysis",
      views: "167",
      image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=900",
      description:
        "Learn how predictive analytics uses historical data, statistical models, and intelligent forecasting to help businesses prepare for the future.",
    },
  ];

  // FILTER POSTS
  const filteredPosts =
    activeCategory === "All"
      ? posts
      : posts.filter(
        (post) => post.category === activeCategory
      );

  // PAGINATION
  const totalPages = Math.ceil(
    filteredPosts.length / postsPerPage
  );

  const startIndex = (currentPage - 1) * postsPerPage;

  const currentPosts = filteredPosts.slice(
    startIndex,
    startIndex + postsPerPage
  );

  if (id) {
    const article = posts.find((post) => String(post.id) === id);

    if (!article) {
      return (
        <main className="site-container py-20 text-center">
          <h1 className="font-['Manrope'] font-bold text-black mb-4">
            Article not found
          </h1>
          <Link to="/blog" className="text-[#0b4f4a] font-semibold hover:underline">
            Back to articles
          </Link>
        </main>
      );
    }

    return <BlogDetail key={article.id} post={article} />;
  }

  // LIKE FUNCTION
  const toggleLike = (id) =>
  {
    setLikedPosts((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  // CHANGE CATEGORY
  const handleCategoryChange = (category) =>
  {
    setActiveCategory(category);
  };

  // CHANGE PAGE
  const handlePageChange = (page) =>
  {
    if (page >= 1 && page <= totalPages)
    {
      setCurrentPage(page);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  return (
    <main className="w-full bg-[#f6f7f9]">

      {/* FEATURED ARTICLE HEADER */}
      <section className="w-full pt-12 md:pt-14 pb-7">

        <div className="max-w-[1120px] mx-auto px-5 sm:px-8 flex flex-col items-center text-center">

          <div className="inline-flex items-center gap-2 bg-[rgba(15,118,110,0.2)] text-[#0b4f4a] px-3 py-1.5 rounded-lg mb-3 font-['Inter'] font-bold text-xs">
            <ShieldCheck size={12} />
            <span>EDITOR'S PICK</span>
          </div>

          <h1 className="font-['Manrope'] font-bold text-black mb-4">
            Featured Article
          </h1>

          <p className="font-['Inter'] text-base md:text-[12px] text-[#475569] max-w-[680px] leading-relaxed">
            We bring together technical expertise and creative thinking to deliver solutions that address business challenges and create new opportunities.
          </p>

        </div>
      </section>

      {/* CATEGORY FILTERS */}
      <section className="w-full pb-5">

        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">

          <div className="flex flex-wrap justify-center gap-3 md:gap-5">

            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`blog-filter-pill font-['Inter'] text-sm md:text-base text-black ${activeCategory === category ? "active" : ""
                  }`}
              >
                {category}
              </button>
            ))}

          </div>

        </div>
      </section>

      {/* BLOG CARDS */}
      <section className="w-full pb-8 md:pb-12">

        <div className="max-w-[1120px] mx-auto px-5 sm:px-8">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

            {currentPosts.map((post) => (

              <article
                key={post.id}
                className="figma-gradient-card !min-h-0 flex flex-col"
              >

                {/* BLOG IMAGE */}
                <div className="w-full aspect-[1.75] rounded-[11.2px] overflow-hidden bg-slate-200">

                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />

                </div>

                {/* CATEGORY AND VIEWS */}
                <div className="flex items-center justify-between gap-2 mt-3 mb-2">

                  <span className="bg-[#c9e1de] text-[#0b4f4a] px-4 py-1 rounded-lg text-[12px] font-bold font-['Inter']">
                    {post.category}
                  </span>

                  <span className="flex items-center gap-1 text-sm text-[#404040]">
                    <Eye size={12} className="text-[#404040]" />
                    {post.views}
                  </span>

                </div>

                {/* TITLE */}
                <h2 className="font-['Manrope'] font-bold text-lg md:text-[15.2px] text-black mb-2">
                  {post.title}
                </h2>

                {/* AUTHOR */}
                <p className="font-['Inter'] text-sm text-[#64748b] mb-2">
                  By {post.author}
                </p>

                {/* DESCRIPTION */}
                <p className="font-['Inter'] text-[12px] text-[#404040] leading-[1.6] mb-3">
                  {post.description}
                </p>

                {/* ACTION BUTTONS */}
                <div className="flex items-center gap-2 mt-auto">

                  <Link
                    to={`/blog/${post.id}`}
                    className="flex-1 bg-[#0b4f4a] text-white rounded-[11.2px] py-3 text-center text-sm font-semibold hover:bg-[#083c38] transition-colors"
                  >
                    Read More
                  </Link>

                  <button
                    onClick={() => toggleLike(post.id)}
                    aria-label="Like article"
                    aria-pressed={likedPosts.includes(post.id)}
                    className={`w-[38.4px] h-[38.4px] flex items-center justify-center rounded-[11.2px] transition-all ${likedPosts.includes(post.id)
                        ? "bg-[#0b4f4a] text-white"
                        : "bg-[#c9e1de] text-[#0b4f4a] hover:bg-[#b2d4cf]"
                      }`}
                  >
                    <Heart
                      size={17.5}
                      fill={
                        likedPosts.includes(post.id)
                          ? "currentColor"
                          : "none"
                      }
                    />
                  </button>

                  <Link
                    to={`/blog/${post.id}#comments`}
                    aria-label="View comments"
                    className="w-[38.4px] h-[38.4px] flex items-center justify-center rounded-[11.2px] bg-[#c9e1de] text-[#0b4f4a] hover:bg-[#b2d4cf] transition-colors"
                  >
                    <MessageCircle size={17.5} />
                  </Link>

                </div>

              </article>

            ))}

          </div>

          {/* NO POSTS FOUND */}
          {filteredPosts.length === 0 && (
            <p className="text-center text-slate-500 py-12 font-['Inter']">
              No articles found in this category.
            </p>
          )}

          {/* PAGINATION */}
          {totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-center gap-2 mt-12">

              {/* PREVIOUS BUTTON */}
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="blog-filter-pill flex items-center justify-center w-10 h-10 text-[#0b4f4a] disabled:opacity-40 disabled:cursor-not-allowed"
                aria-label="Previous page"
              >
                <ChevronLeft size={16.2} />
              </button>

              {/* PAGE NUMBERS */}
              {Array.from(
                { length: totalPages },
                (_, index) => index + 1
              ).map((page) => (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  aria-label={`Go to page ${page}`}
                  aria-current={
                    currentPage === page ? "page" : undefined
                  }
                  className={`blog-filter-pill min-w-10 h-10 px-3 font-['Inter'] text-sm font-semibold text-[#0b4f4a] ${currentPage === page ? "active" : ""
                    }`}
                >
                  {page}
                </button>
              ))}

              {/* NEXT BUTTON */}
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="blog-filter-pill flex items-center justify-center w-10 h-10 text-[#0b4f4a] disabled:opacity-40 disabled:cursor-not-allowed"
                aria-label="Next page"
              >
                <ChevronRight size={16.2} />
              </button>

            </div>
          )}

        </div>

      </section>

    </main>
  );
}

function BlogDetail({ post }) {
  const heroImage =
    post.id === 1 ? "/blog/02-website-development.webp" : post.image;
  const [comments, setComments] = useState([
    {
      name: "Aarav Mehta",
      date: "November 6, 2026",
      image: "/testimonials/avatar-1.png",
      text: "A thoughtful look at how connected infrastructure can make everyday city life more efficient and accessible.",
    },
    {
      name: "Priya Sharma",
      date: "November 7, 2026",
      image: "/testimonials/avatar-2.png",
      text: "The balance between new technology and the needs of local communities is especially important.",
    },
    {
      name: "Rohan Kapoor",
      date: "November 8, 2026",
      image: "/testimonials/avatar-3.png",
      text: "Great overview. I would love to see more examples of sustainable smart-city projects.",
    },
  ]);
  const [commentDraft, setCommentDraft] = useState("");

  const submitComment = (event) => {
    event.preventDefault();
    const text = commentDraft.trim();

    if (!text) {
      return;
    }

    setComments((currentComments) => [
      ...currentComments,
      {
        name: "You",
        date: new Date().toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
        }),
        image: "/testimonials/avatar-1.png",
        text,
      },
    ]);
    setCommentDraft("");
  };

  return (
    <main className="w-full bg-white">
      <div className="w-full h-[clamp(180px,35vw,480px)] overflow-hidden bg-slate-200">
        <img
          src={heroImage}
          alt={post.title}
          className="w-full h-full object-cover"
        />
      </div>

      <article className="site-container py-6 md:py-10">
        <span className="block w-fit bg-[#c9e1de] text-[#0b4f4a] px-4 py-1.5 rounded-lg text-xs font-bold font-['Inter'] mb-3">
          {post.category}
        </span>
        <h1 className="font-['Manrope'] font-bold text-black mb-4">
          {post.title}
        </h1>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600 font-['Inter'] mb-8">
          <span>By {post.author}</span>
          <span className="inline-flex items-center gap-2">
            <CalendarDays size={12} aria-hidden="true" />
            {post.id === 1 ? "November 4, 2026" : "June 26, 2026"}
          </span>
        </div>

        <div className="max-w-5xl">
          <div className="space-y-5 font-['Inter'] text-base md:text-lg leading-relaxed text-slate-700">
            <h2 className="font-['Manrope'] font-bold text-2xl md:text-3xl text-black leading-snug">
              Future of Smart Cities and Technology: How Innovation Transforms
              Urban Living
            </h2>
            <p>
              {post.description} As cities grow, thoughtful technology can help
              communities use resources more efficiently and make essential
              services easier to access.
            </p>
            <p>
              Connected infrastructure, data-informed planning, and sustainable
              design are changing how people move through and experience urban
              spaces. The most successful projects pair innovation with reliable
              systems and the everyday needs of residents.
            </p>
            <p>
              Building better cities is an ongoing collaboration between
              communities, planners, and technology teams. By keeping people at
              the center of that work, new tools can support safer, more
              accessible, and more sustainable urban living.
            </p>
          </div>

          <Link
            to="/blog"
            className="inline-flex items-center gap-2 mt-8 text-[#0b4f4a] font-semibold hover:underline"
          >
            <ArrowLeft size={12} aria-hidden="true" />
            Back to articles
          </Link>
        </div>
      </article>

      <section id="comments" className="w-full bg-[#f6f7f9] py-12 md:py-16 scroll-mt-24">
        <div className="site-container">
          <h2 className="type-section-title font-['Manrope'] font-bold text-black mb-8">
            Comments
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {comments.map((comment) => (
              <article
                key={comment.name}
                className="site-card bg-white border border-slate-200 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={comment.image}
                    alt=""
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-['Manrope'] font-bold text-black">
                      {comment.name}
                    </h3>
                    <p className="font-['Inter'] text-xs text-slate-500">
                      {comment.date}
                    </p>
                  </div>
                </div>
                <p className="font-['Inter'] text-sm leading-relaxed text-slate-600">
                  {comment.text}
                </p>
              </article>
            ))}
          </div>

          <form
            onSubmit={submitComment}
            className="mt-8 rounded-2xl border-[1.6px] border-dashed border-[#0b4f4a]/30 bg-[#c9e1de]/20 p-4 md:p-5"
          >
            <label htmlFor="blog-comment" className="sr-only">
              Draft a comment
            </label>
            <textarea
              id="blog-comment"
              value={commentDraft}
              onChange={(event) => setCommentDraft(event.target.value)}
              placeholder="Draft a comment..."
              maxLength={1000}
              required
              className="min-h-28 w-full resize-y rounded-xl border border-[#0b4f4a]/20 bg-white p-4 font-['Inter'] text-sm text-slate-700 placeholder:text-slate-400 focus:border-[#0b4f4a] focus:outline-none focus:ring-2 focus:ring-[#0b4f4a]/20"
            />
            <div className="mt-3 flex justify-end">
              <button
                type="submit"
                disabled={!commentDraft.trim()}
                className="rounded-xl bg-[#0b4f4a] px-5 py-3 font-['Inter'] text-sm font-semibold text-white transition-colors hover:bg-[#083c38] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Post Comment
              </button>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
