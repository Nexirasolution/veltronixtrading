'use client';
import Image from 'next/image';
import { useState } from 'react';

export default function Gallery({ images, name }) {
  const list = images?.length ? images : ['/placeholder.svg'];
  const [i, setI] = useState(0);
  return (
    <div>
      <div className="gal-main"><Image src={list[i]} alt={name} fill sizes="(max-width:860px) 100vw, 560px" priority /></div>
      {list.length > 1 && (
        <div className="thumbs">
          {list.map((src, n) => (
            <button key={src} onClick={() => setI(n)} aria-current={n === i} aria-label={`Image ${n + 1}`}><Image src={src} alt="" fill sizes="72px" /></button>
          ))}
        </div>
      )}
    </div>
  );
}
