import Link from 'next/link';
import {MenuButton} from '../../components/SiteMenu';
import {notFound} from 'next/navigation';
import Logo from '../../components/Logo';
import {industries,industrySlug,getIndustry,industryProducts} from '../data';
import {productSlug} from '../../products/data';
import {solutionsForIndustry} from '../../solutions/data';
export function generateStaticParams(){return industries.map(i=>({slug:industrySlug(i)}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const i=getIndustry((await params).slug);return i?{title:`${i.name} | Industries | AHWAN LAB`,description:`${i.short} ${i.intro}`}:{}}
export default async function IndustryPage({params}:{params:Promise<{slug:string}>}){const i=getIndustry((await params).slug);if(!i)notFound();const items=industryProducts(i);const others=industries.filter(o=>o!==i);const problems=solutionsForIndustry(i.name);
 return <main className="products-page"><header className="products-header"><div className="container"><div className="products-nav"><Link className="logo" href="/" aria-label="AHWAN LAB"><Logo tagline/></Link><nav className="products-links"><Link href="/industries">Industries</Link><Link href="/products">Ingredients</Link><Link href="/export">Export</Link><Link href="/about">Company</Link><a href="#contact">Contact</a></nav><div className="nav-actions"><Link className="btn btn-gold" href="/#contact">Share Your Requirement</Link><MenuButton/></div></div><div className="products-title"><div className="eyebrow"><Link href="/industries">Industries</Link> · {i.name}</div><h1 className="serif">{i.name}</h1><p>{i.intro}</p></div></div></header>
 <section className="section"><div className="container">
  <div className="section-head"><div><div className="eyebrow">What we supply</div><h2 className="serif">Ingredients for<br/><em>{i.name.toLowerCase()}.</em></h2></div><p className="muted" style={{maxWidth:470}}>Each ingredient is supplied to the activity or CFU count, form and pack you need. Open one for its grades.</p></div>
  <div className="product-grid">{items.map(({product:p,role})=><Link className="product-link" href={`/products/${productSlug(p)}`} key={p.name}><article className="product-card"><div className="product-meta"><span>{p.category}</span><span>{p.type}</span></div><h3 className="serif" style={{marginTop:28}}>{p.name}</h3><p>{role}</p><span className="product-cta">View grades</span></article></Link>)}</div>
  {problems.length>0&&<div className="enquiry-list"><span className="eyebrow">Problems we solve</span><div className="problem-chip-row">{problems.map(p=><Link className="problem-chip" key={p.id} href={`/solutions?p=${p.id}`}>{p.label}</Link>)}<Link className="problem-chip ghost" href={`/solutions?i=${industrySlug(i)}`}>Open the Solution Finder →</Link></div><small>Pick a problem to see which ingredients to use and what to track.</small></div>}
  {i.enquiry&&<div className="enquiry-list"><span className="eyebrow">Also available on enquiry</span><div className="problem-chip-row">{i.enquiry.map(e=><a className="problem-chip" key={e} href={`/?need=ingredient&product=${encodeURIComponent(e)}#contact`}>{e}</a>)}</div><small>Specification, activity and form agreed per enquiry.</small></div>}
  {i.note&&<div className="problem-callout"><div className="eyebrow">Note</div><p>{i.note}</p></div>}
 </div></section>
 <section className="section process-section" id="contact"><div className="container"><div className="catalogue-note" style={{marginTop:0}}><span className="eyebrow">{i.name}</span><strong className="serif">Need a different activity, strain or blend?</strong><a className="btn btn-gold" href={`/?need=ingredient&message=${encodeURIComponent(`Industry: ${i.name}\n`)}#contact`}>Share your requirement</a></div>
  <div className="enquiry-list" style={{marginTop:50}}><span className="eyebrow">Other industries</span><div className="problem-chip-row">{others.map(o=><Link className="problem-chip" key={o.name} href={`/industries/${industrySlug(o)}`}>{o.name}</Link>)}</div></div></div></section>
 </main>}
