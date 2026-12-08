"use client";

import { useState } from "react";
import { copy } from "@/content/copy";

export function MapEmbed() {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={`map-embed ${loaded ? "is-loaded" : ""}`}>
      {loaded ? (
        <iframe
          src="https://www.google.com/maps?q=Belgium+Tower%2C+Ring+Road%2C+Surat&output=embed"
          loading="lazy"
          title={copy.contact.mapFrameTitle}
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <div className="map-placeholder">
          <div className="map-placeholder__grid" aria-hidden="true" />
          <span className="map-placeholder__pin" aria-hidden="true"><span>+</span></span>
          <div className="map-placeholder__caption">
            <span className="eyebrow">SURAT · GUJARAT</span>
            <p>{copy.contact.mapDescription}</p>
            <button className="button button--dark" type="button" onClick={() => setLoaded(true)}>{copy.contact.mapLoad}<span aria-hidden="true">↗</span></button>
          </div>
        </div>
      )}
    </div>
  );
}
