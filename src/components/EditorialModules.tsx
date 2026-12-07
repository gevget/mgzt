import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { EditorialModule } from "@/types/content";
import { withBasePath } from "@/lib/sitePath";

function PhotoGallery({ module }: { module: Extract<EditorialModule, { type: "gallery" }> }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const activeImage = module.images[activeIndex];

  if (!activeImage) return null;

  function openAt(index: number) {
    setActiveIndex(index);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }

  function move(delta: number) {
    setActiveIndex((current) => (current + delta + module.images.length) % module.images.length);
  }

  return (
    <section className="article-gallery" aria-label={module.heading}>
      <div className="article-module-heading">
        <h2>{module.heading}</h2>
        <span className="gallery-count">{module.images.length} фотографии</span>
      </div>
      <div className="gallery-thumbnail-grid">
        {module.images.map((image, index) => (
          <figure key={image.id} className={`gallery-tile gallery-tile--${index + 1}`}>
            <button type="button" className="gallery-tile-button" onClick={() => openAt(index)} aria-label={`Открыть фото ${index + 1}: ${image.alt}`}>
              <Image src={withBasePath(image.src)} alt={image.alt} fill sizes="(max-width: 760px) 90vw, 360px" />
            </button>
            <figcaption>{image.alt}<span>Фото: <a href={image.sourceUrl} target="_blank" rel="noreferrer">{image.credit}</a> · Unsplash License</span></figcaption>
          </figure>
        ))}
      </div>
      <dialog ref={dialogRef} className="gallery-lightbox" aria-label="Просмотр фотографий" onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current?.close(); }}>
        <div className="lightbox-toolbar">
          <span>{activeIndex + 1} / {module.images.length}</span>
          <button type="button" className="plain-button" onClick={() => dialogRef.current?.close()}>Закрыть</button>
        </div>
        <figure>
          <div className="lightbox-image"><Image src={withBasePath(activeImage.src)} alt={activeImage.alt} fill sizes="90vw" priority /></div>
          <figcaption>{activeImage.alt}<span>Фото: <a href={activeImage.sourceUrl} target="_blank" rel="noreferrer">{activeImage.credit}</a> · Unsplash License</span></figcaption>
        </figure>
        <div className="lightbox-controls">
          <button type="button" className="gallery-arrow" aria-label="Предыдущее фото" onClick={() => move(-1)}>←</button>
          <button type="button" className="gallery-arrow" aria-label="Следующее фото" onClick={() => move(1)}>→</button>
        </div>
      </dialog>
    </section>
  );
}

function AudioModule({ module }: { module: Extract<EditorialModule, { type: "audio" }> }) {
  const [state, setState] = useState<"idle" | "playing" | "paused" | "unavailable">("idle");
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  function toggleSpeech() {
    if (!("speechSynthesis" in window)) {
      setState("unavailable");
      return;
    }
    if (state === "playing") {
      window.speechSynthesis.pause();
      setState("paused");
      return;
    }
    if (state === "paused") {
      window.speechSynthesis.resume();
      setState("playing");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(module.transcript);
    utterance.lang = "ru-RU";
    utterance.rate = 0.96;
    utterance.onend = () => setState("idle");
    utterance.onerror = () => setState("unavailable");
    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
    setState("playing");
  }

  function stopSpeech() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    utteranceRef.current = null;
    setState("idle");
  }

  const status = state === "playing" ? "Демо-озвучивание воспроизводится." : state === "paused" ? "Демо-озвучивание приостановлено." : state === "unavailable" ? "Синтез речи недоступен в этом браузере." : "Текст будет озвучен средствами браузера.";

  return (
    <section className="article-audio" aria-labelledby="audio-heading">
      <div className="article-module-heading"><div><p className="eyebrow">Аудиоформат</p><h2 id="audio-heading">{module.heading}</h2></div><span className="audio-mark" aria-hidden="true">◖)))</span></div>
      <p>{module.caption}</p>
      <div className="audio-controls">
        <button type="button" className="plain-button" onClick={toggleSpeech}>{state === "playing" ? "Пауза" : state === "paused" ? "Продолжить" : "Прослушать"}</button>
        {(state === "playing" || state === "paused") && <button type="button" className="text-button" onClick={stopSpeech}>Остановить</button>}
        <span role="status" aria-live="polite">{status}</span>
      </div>
      <details className="audio-transcript"><summary>Текст аудиоверсии</summary><p>{module.transcript}</p></details>
      <small>Демо-озвучивание синтезируется браузером и не отправляет текст на сервер.</small>
    </section>
  );
}

function EditorialTable({ module }: { module: Extract<EditorialModule, { type: "table" }> }) {
  return <div className="article-table-wrap"><table className="article-table"><caption>{module.caption} · демонстрационный пример</caption><thead><tr>{module.headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr></thead><tbody>{module.rows.map((row) => <tr key={row[0]}>{row.map((cell, index) => index === 0 ? <th key={index} scope="row">{cell}</th> : <td key={index} data-label={module.headers[index]}>{cell}</td>)}</tr>)}</tbody></table></div>;
}

export function EditorialModuleView({ module }: { module: EditorialModule }) {
  switch (module.type) {
    case "gallery": return <PhotoGallery module={module} />;
    case "image": return <figure className="article-inline-image"><div><Image src={withBasePath(module.image.src)} alt={module.image.alt} width={module.image.width} height={module.image.height} sizes="(max-width: 760px) 100vw, 830px" /></div><figcaption>{module.caption}<span>Фото: <a href={module.image.sourceUrl} target="_blank" rel="noreferrer">{module.image.credit}</a> · Unsplash License</span></figcaption></figure>;
    case "audio": return <AudioModule module={module} />;
    case "video": return <figure className="article-video"><div className="video-player"><video controls playsInline preload="metadata" poster={withBasePath(module.poster.src)} aria-label={module.heading}><source src={withBasePath(module.src)} type="video/mp4" /><track kind="captions" src={withBasePath("/assets/media/editorial-demo.ru.vtt")} srcLang="ru" label="Русские субтитры" default /></video></div><figcaption>{module.caption}<span>Демо-видеоролик · редакционная заставка</span></figcaption></figure>;
    case "quote": return <blockquote className="article-quote"><p>«{module.text}»</p><footer>{module.attribution}</footer></blockquote>;
    case "stats": return <aside className="article-stats" aria-label={module.heading}><p className="eyebrow">{module.heading}</p><div>{module.values.map((item) => <span key={item.label}><strong>{item.value}</strong>{item.label}</span>)}</div><small>{module.note}</small></aside>;
    case "table": return <EditorialTable module={module} />;
    case "callout": return <aside className="article-callout"><h2>{module.heading}</h2>{module.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</aside>;
    case "summary": return <aside className="article-summary"><h2>{module.heading}</h2><ul>{module.items.map((item) => <li key={item}>{item}</li>)}</ul></aside>;
    case "steps": return <section className="article-steps"><div className="article-module-heading"><h2>{module.heading}</h2></div><ol>{module.items.map((item, index) => <li key={item.heading}><span className="article-step-number">{String(index + 1).padStart(2, "0")}</span><div><h3>{item.heading}</h3><p>{item.body}</p></div></li>)}</ol></section>;
    case "faq": return <section className="article-faq"><div className="article-module-heading"><h2>{module.heading}</h2></div><div>{module.items.map((item) => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div></section>;
    case "link-list": return <nav className="article-link-list" aria-label={module.heading}><div className="article-module-heading"><h2>{module.heading}</h2></div><ul>{module.items.map((item) => <li key={item.href}><div><Link href={item.href}>{item.label} <span aria-hidden="true">→</span></Link><p>{item.description}</p></div></li>)}</ul></nav>;
  }
}
