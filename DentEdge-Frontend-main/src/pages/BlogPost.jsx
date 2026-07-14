import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowLeft, ArrowRight, User, Tag, Share2, Facebook, Twitter, Linkedin, BookOpen } from 'lucide-react';
import { blogPosts, getPostBySlug, getRelatedPosts, getAuthorById } from '../data/blogData';

const BlogPost = () => {
    const { slug } = useParams();
    const navigate = useNavigate();
    const post = getPostBySlug(slug);

    if (!post) {
        return (
            <div className="min-h-screen bg-background">
                <div className=" mx-auto px-6 py-32 text-center">
                    <h1 className="text-4xl font-bold text-foreground mb-4">Article Not Found</h1>
                    <p className="text-muted-foreground mb-8">The article you're looking for doesn't exist or has been moved.</p>
                    <Link
                        to="/blog"
                        className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-medium hover:bg-primary/90 transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Blog
                    </Link>
                </div>
            </div>
        );
    }

    const author = getAuthorById(post.authorId);
    const relatedPosts = getRelatedPosts(post.id, post.category, 3);

    // Get current post index for navigation
    const currentIndex = blogPosts.findIndex(p => p.id === post.id);
    const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
    const nextPost = currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;
  

    return (
        <div className="min-h-screen bg-background">

            {/* Hero Section */}
            <section className="relative w-full bg-primary overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-white/20" />
                    <div className="absolute bottom-10 right-20 w-48 h-48 rounded-full bg-white/10" />
                </div>

                <div className=" mx-auto px-6 py-16 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <Link
                            to="/blog"
                            className="inline-flex items-center gap-2 text-white hover:text-primary-foreground mb-6 transition-colors"
                        >
                            <ArrowLeft className="w-4 h-4" />
                            Back to Blog
                        </Link>

                        <div className="flex flex-wrap items-center gap-3 mb-4">
                            <span className="bg-white/20 text-primary-foreground text-sm font-medium px-4 py-1 rounded-full">
                                {post.category}
                            </span>
                            <span className="flex items-center gap-1 text-white text-sm">
                                <Calendar className="w-4 h-4" />
                                {post.date}
                            </span>
                            <span className="flex items-center gap-1 text-white text-sm">
                                <Clock className="w-4 h-4" />
                                {post.readTime}
                            </span>
                        </div>

                        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground leading-tight">
                            {post.title}
                        </h1>
                    </motion.div>
                </div>
            </section>

            {/* Featured Image */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className=" mx-auto px-6 mt-8"
            >
                <div className="rounded-2xl overflow-hidden shadow-2xl">
                    <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-64 md:h-96 object-cover"
                    />
                </div>
            </motion.div>

            {/* Main Content */}
            <article className=" mx-auto px-6 py-12">
                <div className="grid lg:grid-cols-[1fr_280px] gap-12">
                    {/* Article Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="prose prose-lg max-w-none"
                    >
                        {/* Render markdown-like content */}
                        {post.content.split('\n').map((line, index) => {
                            const trimmedLine = line.trim();

                            if (trimmedLine.startsWith('## ')) {
                                return (
                                    <h2 key={index} className="text-2xl md:text-3xl font-bold text-foreground mt-10 mb-4 first:mt-0">
                                        {trimmedLine.replace('## ', '')}
                                    </h2>
                                );
                            }

                            if (trimmedLine.startsWith('### ')) {
                                return (
                                    <h3 key={index} className="text-xl font-semibold text-foreground mt-8 mb-3">
                                        {trimmedLine.replace('### ', '')}
                                    </h3>
                                );
                            }

                            if (trimmedLine.startsWith('- ')) {
                                return (
                                    <li key={index} className="text-muted-foreground ml-6 mb-2">
                                        {trimmedLine.replace('- ', '')}
                                    </li>
                                );
                            }

                            if (trimmedLine.startsWith('**') && trimmedLine.endsWith('**')) {
                                return (
                                    <p key={index} className="font-semibold text-foreground my-4">
                                        {trimmedLine.replace(/\*\*/g, '')}
                                    </p>
                                );
                            }

                            if (trimmedLine.match(/^\d+\./)) {
                                return (
                                    <li key={index} className="text-muted-foreground ml-6 mb-2 list-decimal">
                                        {trimmedLine.replace(/^\d+\.\s*/, '')}
                                    </li>
                                );
                            }

                            if (trimmedLine.length > 0) {
                                // Handle inline bold text
                                const formattedLine = trimmedLine.replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground">$1</strong>');
                                return (
                                    <p
                                        key={index}
                                        className="text-muted-foreground leading-relaxed mb-4"
                                        dangerouslySetInnerHTML={{ __html: formattedLine }}
                                    />
                                );
                            }

                            return null;
                        })}
                    </motion.div>

                    {/* Sidebar */}
                    <motion.aside
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="space-y-8"
                    >
                        {/* Author Card */}
                        {author && (
                            <div className="bg-card rounded-2xl p-6 shadow-sm">
                                <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-4">Written By</h4>
                                <div className="flex items-start gap-4">
                                    <img
                                        src={author.image}
                                        alt={author.name}
                                        className="w-16 h-16 rounded-full object-cover"
                                    />
                                    <div>
                                        <h5 className="font-semibold text-card-foreground">{author.name}</h5>
                                        <p className="text-sm text-primary">{author.role}</p>
                                    </div>
                                </div>
                                <p className="text-sm text-muted-foreground mt-4 leading-relaxed">
                                    {author.bio}
                                </p>
                                <div className="flex flex-wrap gap-2 mt-4">
                                    {author.specialties.map((specialty, idx) => (
                                        <span
                                            key={idx}
                                            className="text-xs bg-accent text-accent-foreground px-2 py-1 rounded-full"
                                        >
                                            {specialty}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Tags */}
                        <div className="bg-card rounded-2xl p-6 shadow-sm">
                            <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-4 flex items-center gap-2">
                                <Tag className="w-4 h-4" />
                                Topics
                            </h4>
                            <div className="flex flex-wrap gap-2">
                                {post.tags.map((tag, idx) => (
                                    <span
                                        key={idx}
                                        className="text-sm bg-primary/10 text-primary px-3 py-1 rounded-full cursor-pointer hover:bg-primary/20 transition-colors"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Share */}
                        <div className="bg-card rounded-2xl p-6 shadow-sm">
                            <h4 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-4 flex items-center gap-2">
                                <Share2 className="w-4 h-4" />
                                Share Article
                            </h4>
                            <div className="flex gap-3">
                                <button className="w-10 h-10 rounded-full bg-[#1877f2] text-white flex items-center justify-center hover:opacity-90 transition-opacity">
                                    <Facebook className="w-5 h-5" />
                                </button>
                                <button className="w-10 h-10 rounded-full bg-[#1da1f2] text-white flex items-center justify-center hover:opacity-90 transition-opacity">
                                    <Twitter className="w-5 h-5" />
                                </button>
                                <button className="w-10 h-10 rounded-full bg-[#0077b5] text-white flex items-center justify-center hover:opacity-90 transition-opacity">
                                    <Linkedin className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                      
                    </motion.aside>
                </div>
            </article>

            {/* Post Navigation */}
            <section className=" bg-accent/30">
                <div className=" mx-auto px-6 py-8">
                    <div className="grid md:grid-cols-2 gap-6">
                        {prevPost ? (
                            <Link
                                to={`/blog/${prevPost.slug}`}
                                className="group flex items-center gap-4 p-4 rounded-xl bg-card hover:border-primary/30 hover:shadow-md transition-all"
                            >
                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                    <ArrowLeft className="w-5 h-5 text-primary" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm text-muted-foreground">Previous Article</p>
                                    <p className="font-medium text-card-foreground truncate group-hover:text-primary transition-colors">
                                        {prevPost.title}
                                    </p>
                                </div>
                            </Link>
                        ) : <div />}

                        {nextPost && (
                            <Link
                                to={`/blog/${nextPost.slug}`}
                                className="group flex items-center gap-4 p-4 rounded-xl bg-card hover:border-primary/30 hover:shadow-md transition-all text-right md:ml-auto"
                            >
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm text-muted-foreground">Next Article</p>
                                    <p className="font-medium text-card-foreground truncate group-hover:text-primary transition-colors">
                                        {nextPost.title}
                                    </p>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                    <ArrowRight className="w-5 h-5 text-primary" />
                                </div>
                            </Link>
                        )}
                    </div>
                </div>
            </section>

            {/* Related Posts */}
            {relatedPosts.length > 0 && (
                <section className="py-16 bg-background">
                    <div className=" mx-auto px-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-center mb-10"
                        >
                            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">Related Articles</h2>
                            <p className="text-muted-foreground">More articles in {post.category}</p>
                        </motion.div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {relatedPosts.map((relatedPost, index) => {
                                const relatedAuthor = getAuthorById(relatedPost.authorId);
                                return (
                                    <motion.article
                                        key={relatedPost.id}
                                        initial={{ opacity: 0, y: 30 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                    >
                                        <Link
                                            to={`/blog/${relatedPost.slug}`}
                                            className="group block bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                                        >
                                            <div className="h-40 overflow-hidden">
                                                <img
                                                    src={relatedPost.image}
                                                    alt={relatedPost.title}
                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                />
                                            </div>
                                            <div className="p-5">
                                                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                                                    <Calendar className="w-3 h-3" />
                                                    {relatedPost.date}
                                                </div>
                                                <h3 className="font-semibold text-card-foreground line-clamp-2 group-hover:text-primary transition-colors">
                                                    {relatedPost.title}
                                                </h3>
                                                <div className="flex items-center gap-2 mt-3 pt-3 ">
                                                    <User className="w-3 h-3 text-muted-foreground" />
                                                    <span className="text-xs text-muted-foreground">{relatedAuthor?.name}</span>
                                                </div>
                                            </div>
                                        </Link>
                                    </motion.article>
                                );
                            })}
                        </div>
                    </div>
                </section>
            )}

            {/* CTA Section */}
            <section className="py-16 bg-primary">
                <div className=" mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
                            Ready to Transform Your Smile?
                        </h2>
                        <p className="text-primary-foreground/90 mb-8  mx-auto">
                            Book a consultation with our expert dental team and take the first step towards optimal oral health.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                to="/booking"
                                className="bg-white text-primary hover:bg-white/90 px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
                            >
                                Book Appointment
                            </Link>
                            <Link
                                to="/contact-us"
                                className="border-2 border-white text-primary-foreground hover:bg-white/10 px-8 py-3 rounded-full font-semibold transition-all duration-300"
                            >
                                Contact Us
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

        </div>
    );
};

export default BlogPost;