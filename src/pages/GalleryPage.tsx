import { useState } from "react";
import PhotoAlbum from "react-photo-album";
import Lightbox from "yet-another-react-lightbox";
import Video from "yet-another-react-lightbox/plugins/video";
import "yet-another-react-lightbox/styles.css";
import { motion } from "framer-motion";

const media = [
  {
    type: "image",
    src: "/assets/images/cvbeyrsdqzwvepxbxl8g.webp",
    width: 1600,
    height: 900,
    title: "Cataract Surgery",
  },
  {
    type: "image",
    src: "/assets/images/npsbko0ueyev0hcqkmet.webp",
    width: 1280,
    height: 720,
    title: "Eye treatment",
  },
  {
    type: "video",
    src: "/assets/videos/surgery-video1.mp4",
    width: 1280,
    height: 720,
    title: "Surgical Procedure Video",
  },
  {
    type: "image",
    src: "/assets/images/olsc6krsuxuehloognle.webp",
    width: 1600,
    height: 2400,
    title: "Eye Examination",
  },
  {
    type: "video",
    src: "/assets/videos/surgery-video2.mp4",
    width: 1200,
    height: 900,
    title: "Patient Care",
  },
  {
    type: "image",
    src: "/assets/images/surge.webp",
    width: 1600,
    height: 1200,
    title: "Community Outreach",
  },
  {
    type: "image",
    src: "/assets/images/uvx7qszobdwjbvncwfqs.webp",
    width: 1600,
    height: 1200,
    title: "Community Outreach",
  },
  {
    type: "image",
    src: "/assets/images/zyuef7tngxqfuuw8ca6y.webp",
    width: 1600,
    height: 1200,
    title: "Community Outreach",
  },
  {
    type: "video",
    src: "/assets/videos/surgery-video3.mp4",
    width: 1280,
    height: 720,
    title: "Awareness Campaign",
  },
  {
    type: "image",
    src: "/assets/images/gkm1krp8emlidbh3atnh.webp",
    width: 1600,
    height: 1200,
    title: "Community Outreach",
  },
];

const GalleryPage = () => {
  const [index, setIndex] = useState(-1);

  return (
    <div>
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-cyan-800 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h1
              className="text-4xl md:text-5xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Our Mission in Action: Free Eye Care
            </motion.h1>
            <motion.p
              className="text-lg text-cyan-100"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Through these glimpses, witness how our foundation has brought
              light to countless lives by offering free eye checkups, cataract
              surgeries, community outreach camps, and awareness drives.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <PhotoAlbum
              layout="masonry"
              photos={media.map((item) => ({
                src: item.src,
                width: item.width,
                height: item.height,
                title: item.title,
                type: item.type,
              }))}
              spacing={10}
              columns={(containerWidth) =>
                Math.max(2, Math.floor(containerWidth / 250))
              }
              renderPhoto={({ photo, wrapperStyle, imageProps }) => (
                <div style={{ ...wrapperStyle, position: "relative" }}>
                  {photo.type === "video" ? (
                    <video
                      src={photo.src}
                      className="w-full h-auto rounded-lg shadow-md"
                      muted
                      loop
                      autoPlay
                    />
                  ) : (
                    <img
                      loading="lazy"
                      {...imageProps}
                      className="rounded-lg shadow-md transition-transform duration-300 hover:scale-105 object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-lg flex items-end p-4">
                    <h3 className="text-white font-medium">{photo.title}</h3>
                  </div>
                </div>
              )}
              onClick={({ index }) => setIndex(index)}
            />
          </motion.div>

          {/* Lightbox for full view */}
          <Lightbox
            open={index >= 0}
            index={index}
            close={() => setIndex(-1)}
            slides={media.map(({ src, type, title }) => {
              if (type === "video") {
                return {
                  type: "video",
                  title,
                  sources: [{ src, type: "video/mp4" }],
                };
              }
              return { src, title };
            })}
            plugins={[Video]}
          />
        </div>
      </section>
    </div>
  );
};

export default GalleryPage;
