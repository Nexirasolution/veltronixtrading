import Link from 'next/link';
import Image from 'next/image';

export default function ProductCard({ p, priority = false }) {
  return (
    <Link href={`/products/${p.slug}`} className="pcard">
      <div className="pimg">
        <Image src={p.images?.[0] || '/placeholder.svg'} alt={p.name} fill sizes="(max-width:600px) 90vw, (max-width:1100px) 45vw, 280px" priority={priority} />
      </div>
      <div className="pbody">
        {p.category?.name && <span className="pcat">{p.category.name}</span>}
        <h3>{p.name}</h3>
        {p.modelNo && <span className="pmodel">Model: {p.modelNo}</span>}
        {p.shortDescription && <p>{p.shortDescription}</p>}
        <span className="pmore">View specifications</span>
      </div>
    </Link>
  );
}
