"use client";

import { ArrowRight, FileCheck2, ScrollText, Snowflake, Syringe } from "lucide-react";
import Image from "next-export-optimize-images/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { TelegramIcon } from "@/components/icons";
import type { WinterCover } from "@/lib/content";
import { telegramWith } from "@/lib/format";
import styles from "./WinterHero.module.css";

const snowKey = "oriokerg-snow";

// Light centres in the original 1816 x 866 photo, before responsive cropping.
const bulbs = [
  [82, 37], [108, 155], [42, 171], [1062, 330], [1120, 342],
  [1531, 104], [1705, 135], [1581, 337], [1723, 312],
];

// Stable placement keeps the exported HTML and first client render identical.
const flakes = Array.from({ length: 92 }, (_, i) => ({
  left: `${(i * 37.7) % 100}%`,
  width: 1 + (i % 4),
  animationDelay: `-${(i * 7.31) % 19}s`,
  animationDuration: `${11 + ((i * 7) % 12)}s`,
}));

function WinterScene({ image }: { image: string }) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    try {
      setEnabled(localStorage.getItem(snowKey) !== "off");
    } catch {
      setEnabled(true);
    }
  }, []);

  function toggle() {
    setEnabled(!enabled);
    try {
      localStorage.setItem(snowKey, enabled ? "off" : "on");
    } catch {
      // The control still works when storage is disabled.
    }
  }

  return (
    <>
      <div className={styles.scene} aria-hidden="true">
        <div className={styles.photo}>
          <Image src={image} alt="" fill priority sizes="(max-width: 960px) 200vw, 100vw" />
          {enabled && image === "/images/winter-glaphira.webp" && bulbs.map(([x, y], i) => (
            <span
              key={x}
              className={styles.glint}
              style={{
                left: `${100 * x / 1816}%`,
                top: `${100 * y / 866}%`,
                animationDelay: `-${i * 1.7}s`,
              }}
            />
          ))}
        </div>
      </div>
      {enabled && (
        <div className={styles.snow} aria-hidden="true">
          {flakes.map((style, i) => <i key={i} style={style} />)}
        </div>
      )}
      <button
        type="button"
        className={styles.toggle}
        aria-label="Снег и мерцание гирлянды"
        aria-pressed={enabled}
        title={enabled ? "Выключить зимние эффекты" : "Включить зимние эффекты"}
        onClick={toggle}
      >
        <Snowflake size={22} strokeWidth={1.5} aria-hidden="true" />
      </button>
    </>
  );
}

export function WinterHero({ cover, telegram }: { cover: WinterCover; telegram: string }) {
  return (
    <section className={styles.hero}>
      <WinterScene image={cover.image} />
      <div className={styles.copy}>
        <p className={styles.kicker}>{cover.kicker}</p>
        <h1 className="font-serif font-medium">
          {cover.title} <em className="block text-accent-soft">{cover.accent}</em>
        </h1>
        <p className={styles.subtitle}>{cover.subtitle}</p>
        <div className={styles.actions}>
          <Link href="/kittens" data-ym-goal="cta_choose">
            Посмотреть котят <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <a
            href={telegramWith(telegram, "Здравствуйте! Пишу с сайта OrioKerg — расскажите о котятах")}
            target="_blank"
            rel="noreferrer"
          >
            <TelegramIcon className="h-4 w-4" /> Написать нам
          </a>
        </div>
        <ul className={styles.trust}>
          <li><ScrollText aria-hidden="true" />Документы WCF</li>
          <li><Syringe aria-hidden="true" />Прививки по возрасту</li>
          <li><FileCheck2 aria-hidden="true" />Договор</li>
        </ul>
      </div>
    </section>
  );
}
