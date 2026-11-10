import Image from 'next/image';

/** Page heading band. `image` (from Admin → Site content → Page banners) is optional. */
export default function PageHead({ title, subtitle, image, children }) {
  return (
    <section className={`phead ${image ? 'has-img' : ''}`}>
      {image && (
        <>
          <Image src={image} alt="" fill priority sizes="100vw" quality={80} className="pbg" />
          <div className="pov" />
        </>
      )}
      <div className="wrap">
        {children}
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </section>
  );
}
