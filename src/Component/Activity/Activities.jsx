
import React, { useMemo, useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { allNews } from '../utils/data';
import { motion } from 'framer-motion';

import {
  Calendar,
  ChevronLeft,
  Share2,
  TrendingUp,
  Newspaper,
  Images,
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
MapPin
} from 'lucide-react';

const Activities = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const decodedSlug = decodeURIComponent(slug);

  // Gallery viewer states
  const [activeImage, setActiveImage] = useState(null);
  const [zoom, setZoom] = useState(1);

  // Scroll to top when activity changes
  useEffect(() => {
    window.scrollTo(0, 0);

  }, [slug]);

  // Get current activity and highlights
  const { selectedNews, highlights } = useMemo(() => {
    const allItems = Object.values(allNews)
      .filter(Array.isArray)
      .flat();
      

    const current = allItems.find(
      (item) => item.title === decodedSlug
    );

    const otherNews = allItems
      .filter((item) => item.title !== decodedSlug)
      .slice(0, 5);

    return {
      selectedNews: current,
      highlights: otherNews
    };
  }, [decodedSlug]);

  // Optional gallery images
  const galleryImages = Array.isArray(selectedNews?.gallery)
    ? selectedNews.gallery.filter((photo) =>
        typeof photo === 'string'
          ? photo.trim() !== ''
          : photo?.src
      )
    : [];

  // Open gallery image
  const openImage = (photo) => {
    const imageSrc =
      typeof photo === 'string' ? photo : photo.src;

    setActiveImage(imageSrc);
    setZoom(1);
  };

  // Close gallery viewer
  const closeImage = () => {
    setActiveImage(null);
    setZoom(1);
  };

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeImage();
      }

      if (activeImage && e.key === '+') {
        setZoom((prev) => Math.min(prev + 0.25, 3));
      }

      if (activeImage && e.key === '-') {
        setZoom((prev) => Math.max(prev - 0.25, 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeImage]);

  // Share functionality
  const handleShare = async () => {
    const firstParagraph = selectedNews?.news?.[0];

    const shareText =
      typeof firstParagraph === 'string'
        ? firstParagraph
        : firstParagraph?.data || '';

    const shareData = {
      title: selectedNews?.title,
      text: shareText.slice(0, 100) + '...',
      url: window.location.href
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert('लिङ्क क्लिपबोर्डमा प्रतिलिपि गरियो!');
      }
    } catch (err) {
      console.log('Error sharing:', err);
    }
  };

  if (!selectedNews) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-4 text-center">
        <h2 className="text-2xl font-bold text-gray-600 mb-4">
          गतिविधि फेला परेन
        </h2>

        <button
          onClick={() => navigate('/activity')}
          className="text-blue-600 flex items-center gap-2"
        >
          <ChevronLeft size={20} />
          नियमित कार्यक्रममा जानुहोस्
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">

      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-12">

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1 text-gray-500 hover:text-blue-600 transition-colors mb-8 group bg-white px-4 py-2 rounded-full shadow-sm w-fit"
        >
          <ChevronLeft
            size={20}
            className="group-hover:-translate-x-1 transition-transform"
          />
          <span className="font-medium">पछाडि</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">

          {/* LEFT: Main Content */}
          <motion.main
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-8 bg-white rounded-3xl p-5 md:p-10 shadow-sm border border-gray-100"
          >

            {/* Article Header */}
            <header className="mb-8">

              <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-gray-900 leading-tight mb-6">
                {selectedNews.title}
              </h1>

              <div className="flex flex-wrap items-center justify-between gap-4 border-y border-gray-50 py-5">

                {selectedNews.date && (
                  <div className="flex items-center gap-2 text-gray-500">
                    <Calendar size={18} className="text-blue-600" />

                    <span lang="ne" translate="no" className="text-sm font-semibold">
                      {selectedNews.date}
                    </span>
                  </div>
                )}
                {selectedNews.location && (
                  <div className="flex items-center gap-2 text-gray-500">
                    <MapPin size={18} className="text-blue-600" />

                    <span className="text-sm font-semibold">
                      {selectedNews.location}
                    </span>
                  </div>
                )}

                {

                }

                <button
                  onClick={handleShare}
                  className="flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-xl hover:bg-blue-600 hover:text-white transition-all duration-300 font-bold"
                >
                  <Share2 size={18} />
                  <span>साझा गर्नुहोस्</span>
                </button>

              </div>
            </header>

            {/* Cover Image */}
            {/* {selectedNews.image && (
              <div className="rounded-2xl overflow-hidden mb-10 shadow-lg">

                <img
                  src={selectedNews.image}
                  alt={selectedNews.title}
                  className="w-full h-auto object-cover"
                />

              </div>
            )} */}

            {/* Article Content */}
            <article className="space-y-7">

              {selectedNews.news?.map((paragraph, index) => {

                // Support both old string format and new object format
                const paragraphTitle =
                  typeof paragraph === 'object'
                    ? paragraph.title
                    : null;

                const paragraphData =
                  typeof paragraph === 'string'
                    ? paragraph
                    : paragraph.data;

                return (
                  <section key={index}>

                    {/* Show heading only when title exists */}
                    {paragraphTitle && (
                      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 border-l-4 border-blue-600 pl-4">
                        {paragraphTitle}
                      </h2>
                    )}

                    {paragraphData && (
                      <p className="text-gray-700 text-lg md:text-xl leading-relaxed text-justify font-normal">
                        {paragraphData}
                      </p>
                    )}

                  </section>
                );
              })}

            </article>

            {/* OPTIONAL PHOTO GALLERY */}
            {galleryImages.length > 0 && (
              <section className="mt-14 pt-10 border-t border-gray-100">

                <div className="flex items-center gap-3 mb-8 border-l-4 border-blue-600 pl-4">

                  <Images size={26} className="text-blue-600" />

                  <h2 className="text-2xl font-bold text-gray-900">
                    कार्यक्रमका तस्बिरहरू
                  </h2>

                </div>

                {/* Gallery Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                  {galleryImages.map((photo, index) => {

                    const imageSrc =
                      typeof photo === 'string'
                        ? photo
                        : photo.src;

                    const imageAlt =
                      typeof photo === 'string'
                        ? `${selectedNews.title} - Photo ${index + 1}`
                        : photo.alt || `${selectedNews.title} - Photo ${index + 1}`;

                    const caption =
                      typeof photo === 'object'
                        ? photo.caption
                        : null;

                    return (
                      <figure
                        key={`${imageSrc}-${index}`}
                        className="group overflow-hidden rounded-xl bg-gray-50"
                      >

                        <button
                          type="button"
                          onClick={() => openImage(photo)}
                          className="relative block w-full overflow-hidden rounded-xl cursor-zoom-in"
                          aria-label={`View image ${index + 1}`}
                        >

                          <img
                            src={imageSrc}
                            alt={imageAlt}
                            loading="lazy"
                            className="w-full h-64 md:h-72 object-cover transition-transform duration-500 group-hover:scale-105"
                          />

                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">

                            <ZoomIn
                              size={36}
                              className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            />

                          </div>

                        </button>

                        {caption && (
                          <figcaption className="text-sm text-gray-600 mt-3 px-2">
                            {caption}
                          </figcaption>
                        )}

                      </figure>
                    );
                  })}

                </div>

              </section>
            )}

          </motion.main>

          {/* RIGHT: Sidebar Highlights */}
          <aside className="lg:col-span-4 space-y-8">

            <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 sticky top-6">

              <div className="flex items-center gap-2 mb-6 border-l-4 border-blue-600 pl-3">

                <TrendingUp size={20} className="text-blue-600" />

                <h3 className="text-xl font-bold text-gray-900">
                  अन्य हाइलाइटहरू
                </h3>

              </div>

              <div className="space-y-6">

                {highlights.map((item, idx) => (
                  <Link
                    key={idx}
                    to={`/activity/activities/${encodeURIComponent(item.title)}`}
                    className="flex gap-4 group cursor-pointer"
                  >

                    <div className="w-24 h-20 flex-shrink-0 rounded-xl overflow-hidden shadow-sm">

                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      )}

                    </div>

                    <div className="flex flex-col justify-center">

                      <h4 className="text-sm font-bold text-gray-800 line-clamp-2 group-hover:text-blue-600 transition-colors leading-snug">
                        {item.title}
                      </h4>

                      {item.date && (
                        <span lang="ne" translate="no" className="text-[10px] text-gray-400 mt-1 flex items-center gap-1">
                          <Calendar size={10} />
                          {item.date}
                        </span>
                      )}

                    </div>

                  </Link>
                ))}

              </div>

              {/* Sidebar Footer */}
              <div className="mt-8 pt-6 border-t border-gray-50">

                <div className="bg-blue-600 rounded-2xl p-6 text-white text-center">

                  <Newspaper
                    className="mx-auto mb-3 opacity-50"
                    size={32}
                  />

                  <p className="text-sm font-medium">
                    थप गतिविधिहरूको लागि हामीसँग जोडिनुहोस्।
                  </p>

                </div>

              </div>

            </div>

          </aside>

        </div>
      </div>

      {/* ================================= */}
      {/* FULLSCREEN IMAGE VIEWER */}
      {/* ================================= */}

      {activeImage && (
        <div
          onClick={closeImage}
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
        >

          {/* Close Button */}
          <button
            type="button"
            onClick={closeImage}
            className="absolute top-5 right-5 z-50 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            aria-label="Close image viewer"
          >
            <X size={28} />
          </button>

          {/* Zoom Controls */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute top-5 left-5 z-50 flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-full p-2"
          >

            <button
              type="button"
              onClick={() =>
                setZoom((prev) => Math.max(prev - 0.25, 1))
              }
              disabled={zoom <= 1}
              className="p-2 text-white hover:bg-white/20 rounded-full disabled:opacity-30"
              aria-label="Zoom out"
            >
              <ZoomOut size={22} />
            </button>

            <span className="text-white text-sm font-semibold min-w-12 text-center">
              {Math.round(zoom * 100)}%
            </span>

            <button
              type="button"
              onClick={() =>
                setZoom((prev) => Math.min(prev + 0.25, 3))
              }
              disabled={zoom >= 3}
              className="p-2 text-white hover:bg-white/20 rounded-full disabled:opacity-30"
              aria-label="Zoom in"
            >
              <ZoomIn size={22} />
            </button>

            <button
              type="button"
              onClick={() => setZoom(1)}
              className="p-2 text-white hover:bg-white/20 rounded-full"
              aria-label="Reset zoom"
            >
              <RotateCcw size={20} />
            </button>

          </div>

          {/* Main Image */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full h-full flex items-center justify-center overflow-auto"
          >

            <img
              src={activeImage}
              alt="Gallery preview"
              onWheel={(e) => {
                setZoom((prev) =>
                  e.deltaY < 0
                    ? Math.min(prev + 0.25, 3)
                    : Math.max(prev - 0.25, 1)
                );
              }}
              style={{
                transform: `scale(${zoom})`,
                transition: 'transform 0.2s ease',
                transformOrigin: 'center center'
              }}
              className="max-w-full max-h-full object-contain cursor-zoom-in select-none"
            />

          </div>

          {/* Viewer Instructions */}
          <div className="absolute bottom-5 text-white/60 text-xs text-center">
            Zoom controls वा mouse scroll प्रयोग गर्नुहोस् · बन्द गर्न बाहिर क्लिक गर्नुहोस्
          </div>

        </div>
      )}

    </div>
  );
};

export default Activities;
