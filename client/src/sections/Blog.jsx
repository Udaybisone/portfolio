import SectionHeader from "../components/SectionHeader";
import { blogPosts } from "../data/blogPosts";

const Blog = () => {
  if (!blogPosts.length) return null;

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Blog & Learning Notes"
        subtitle="Short technical notes and reflections as I learn."
      />

      <div className="section-container grid md:grid-cols-2 gap-5">
        {blogPosts.map((post, idx) => (
          <article key={idx} className="glass-card p-5 text-sm space-y-2">
            <p className="text-xs text-slate-400">{post.date}</p>
            <h3 className="font-semibold text-slate-100">{post.title}</h3>
            <p className="text-slate-300 text-xs">{post.summary}</p>
            {post.link && (
              <a
                href={post.link}
                className="inline-block text-xs text-accent hover:underline"
              >
                Read more
              </a>
            )}
          </article>
        ))}
      </div>
    </div>
  );
};

export default Blog;
