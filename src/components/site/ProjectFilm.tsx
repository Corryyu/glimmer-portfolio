import { useId, useState, type ReactNode } from "react";

export interface PreviewFilm {
  src: string;
  poster: string;
  seconds: number;
  width: number;
  height: number;
  summary: string;
}

export function ProjectFilm({ film, title, children }: { film: PreviewFilm; title: string; children: ReactNode }) {
  const [state, setState] = useState<"cover" | "open" | "unavailable">("cover");
  const stageId = useId();
  const open = state === "open";

  return (
    <div className="project-film" data-open={open}>
      <div className="project-film-stage">
        <button type="button" className="project-film-trigger" aria-controls={stageId} aria-expanded={open}
          onClick={() => setState(open ? "cover" : "open")}>
          <span className="project-film-trigger-copy">
            {!open && <span className="project-film-play-icon" aria-hidden="true" />}
            {open ? "返回封面" : `播放 ${film.seconds} 秒预览`}
          </span>
        </button>
        <div id={stageId}>
          <div className="project-film-cover" aria-hidden={open}>{children}</div>
          {open && (
            <video className="project-film-player" src={film.src} poster={film.poster}
              width={film.width} height={film.height} controls autoPlay muted playsInline preload="metadata"
              aria-label={`${title} 短片`} aria-describedby={`${stageId}-summary`} onError={() => setState("unavailable")} />
          )}
        </div>
      </div>
      <p id={`${stageId}-summary`} className="sr-only">{film.summary}</p>
      {state === "unavailable" && <p className="project-film-status" role="status">短片暂时无法播放，请稍后重试。</p>}
    </div>
  );
}
