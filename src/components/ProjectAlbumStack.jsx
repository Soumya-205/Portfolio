import { useState, useRef, useEffect, useCallback } from "react";
import "./ProjectAlbumStack.css";

export default function ProjectAlbumStack({ projects }) {
  const [front, setFront] = useState(0);
  const [openIndex, setOpenIndex] = useState(null);
  const viewportRef = useRef(null);
  const backButtonRef = useRef(null);
  const scrollLockRef = useRef(false);
  const touchStartYRef = useRef(null);

  const isOpen = openIndex !== null;

  const cycle = useCallback(
    (dir) => {
      setFront((f) => (f + dir + projects.length) % projects.length);
    },
    [projects.length]
  );

  const openProject = (index) => setOpenIndex(index);
  const closeProject = () => setOpenIndex(null);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    function handleWheel(e) {
      if (isOpen) return;
      e.preventDefault();
      if (scrollLockRef.current) return;
      scrollLockRef.current = true;
      cycle(e.deltaY > 0 ? 1 : -1);
      setTimeout(() => {
        scrollLockRef.current = false;
      }, 260);
    }

    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, [isOpen, cycle]);

  function handleTouchStart(e) {
    touchStartYRef.current = e.touches[0].clientY;
  }
  function handleTouchEnd(e) {
    if (isOpen || touchStartYRef.current === null) return;
    const delta = touchStartYRef.current - e.changedTouches[0].clientY;
    if (Math.abs(delta) > 30) cycle(delta > 0 ? 1 : -1);
    touchStartYRef.current = null;
  }

  function handleCardKeyDown(e, index) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openProject(index);
    } else if (e.key === "ArrowRight") {
      cycle(1);
    } else if (e.key === "ArrowLeft") {
      cycle(-1);
    }
  }

  useEffect(() => {
    if (isOpen && backButtonRef.current) {
      backButtonRef.current.focus();
    }
    function handleEscape(e) {
      if (e.key === "Escape" && isOpen) closeProject();
    }
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen]);

  const order = [0, 1, 2, 3]
    .slice(0, Math.min(4, projects.length))
    .map((i) => (front + i) % projects.length);

  return (
    <div className="album-browser">
      <div className="album-browser-chrome" aria-hidden="true">
        <span className="dot dot-red" />
        <span className="dot dot-amber" />
        <span className="dot dot-green" />
        <div className="chrome-bar" />
      </div>

      <div
        className="album-viewport"
        ref={viewportRef}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <p className="album-viewport-label">Projects</p>

        {!isOpen && (
          <div className="stack-view">
            <div className="stack" role="list" aria-label="Project albums">
              {order.map((projectIndex, depth) => {
                const p = projects[projectIndex];
                const isFront = depth === 0;
                return (
                  <div
                    key={p.id}
                    role="listitem"
                    className="album-card"
                    tabIndex={isFront ? 0 : -1}
                    aria-hidden={!isFront}
                    aria-label={isFront ? `Open ${p.name} project` : undefined}
                    onClick={isFront ? () => openProject(projectIndex) : undefined}
                    onKeyDown={isFront ? (e) => handleCardKeyDown(e, projectIndex) : undefined}
                    style={{
                      "--depth": depth,
                      background: `linear-gradient(135deg, ${p.colorA} 50%, ${p.colorB} 50%)`,
                      cursor: isFront ? "pointer" : "default",
                    }}
                  >
                    <span
                      className="album-card-name"
                      style={{ opacity: isFront ? 1 : 0.55 }}
                    >
                      {p.name}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="stack-controls">
              <button
                type="button"
                className="stack-arrow"
                onClick={() => cycle(-1)}
                aria-label="Previous project"
              >
                &larr;
              </button>
              <p className="stack-hint">
                scroll or swipe to browse &middot; click to open
              </p>
              <button
                type="button"
                className="stack-arrow"
                onClick={() => cycle(1)}
                aria-label="Next project"
              >
                &rarr;
              </button>
            </div>
            <span className="stack-counter">
              {front + 1} of {projects.length}
            </span>
          </div>
        )}

        {isOpen && (
          <ProjectDetail
            project={projects[openIndex]}
            onClose={closeProject}
            backButtonRef={backButtonRef}
          />
        )}
      </div>
    </div>
  );
}

function ProjectDetail({ project, onClose, backButtonRef }) {
  return (
    <div className="detail-view" role="region" aria-label={`${project.name} details`}>
      <button
        type="button"
        className="back-button"
        onClick={onClose}
        ref={backButtonRef}
      >
        &larr; Back to projects
      </button>

      <div className="detail-scene">
        <div
          className="detail-vinyl"
          style={{ background: project.vinyl }}
          aria-hidden="true"
        >
          <div className="vinyl-grooves" />
          <div className="vinyl-highlight" />
          <div
            className="vinyl-label"
            style={{ background: project.colorA }}
          >
            <div className="vinyl-spindle" style={{ background: project.vinyl }} />
          </div>
        </div>
        <div
          className="detail-album"
          style={{
            background: `linear-gradient(135deg, ${project.colorA} 50%, ${project.colorB} 50%)`,
          }}
        />
      </div>

      <div className="detail-content">
        <h3 className="detail-title">{project.name}</h3>
        <p className="detail-stack">{project.stack}</p>
        <p className="detail-description">{project.description}</p>

        {project.images && project.images.length > 0 && (
          <div className="detail-images">
            {project.images.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`${project.name} screenshot ${i + 1}`}
                loading="lazy"
              />
            ))}
          </div>
        )}

        {(project.links?.github || project.links?.live) && (
          <div className="detail-links">
            {project.links.github && (
              <a href={project.links.github} target="_blank" rel="noreferrer">
                View code
              </a>
            )}
            {project.links.live && (
              <a href={project.links.live} target="_blank" rel="noreferrer">
                View live
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}