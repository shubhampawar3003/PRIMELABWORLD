 "use client";

import { useMemo, useState, type FormEvent } from "react";
import { ArrowRight, Atom, Beaker, BookOpen, Calculator, FlaskConical, GraduationCap, Menu, Microscope, Search, ShieldCheck, Truck, Headphones, MessageCircle, X, SlidersHorizontal, PencilRuler, Palette, ClipboardList } from "lucide-react";

type Product = { id:number; name:string; category:string; price:string; tag:string; image:string; description:string };
const products: Product[] = [
  { id:1, name:"Student Compound Microscope", category:"Microscopes", price:"Request price", tag:"School essential", image:"https://images.unsplash.com/photo-1581093458791-9d42e3c4f4f2?auto=format&fit=crop&w=900&q=85", description:"Student-friendly microscope for school biology practicals and science demonstrations." },
  { id:2, name:"School Science Experiment Kit", category:"Science Kits", price:"Request price", tag:"Popular", image:"https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=900&q=85", description:"Hands-on science learning kit for classroom demonstrations and practical activities." },
  { id:3, name:"Laboratory Glassware Set", category:"Lab Glassware", price:"Request price", tag:"Lab essential", image:"https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?auto=format&fit=crop&w=900&q=85", description:"Beakers, flasks and measuring glassware for school and college laboratories." },
  { id:4, name:"Physics Lab Apparatus Set", category:"Physics Equipment", price:"Request price", tag:"Practical learning", image:"https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=85", description:"Apparatus for classroom demonstrations and physics laboratory experiments." },
  { id:5, name:"Chemistry Practical Kit", category:"Chemistry Equipment", price:"Request price", tag:"Classroom favourite", image:"https://images.unsplash.com/photo-1603869234117-4c2c6e0e5e5e?auto=format&fit=crop&w=900&q=85", description:"Common chemistry practical equipment and learning supplies for educational labs." },
  { id:6, name:"Biology Models & Charts", category:"Biology Models", price:"Request price", tag:"Visual learning", image:"https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=900&q=85", description:"Teaching aids, biology models and charts for visual classroom learning." },
  { id:7, name:"School Stationery Combo", category:"Stationery", price:"Request price", tag:"Daily essentials", image:"https://images.unsplash.com/photo-1455390582262-044c46d7b2a2?auto=format&fit=crop&w=900&q=85", description:"Notebooks, pens, pencils, erasers, sharpeners and classroom stationery supplies." },
  { id:8, name:"Geometry & Mathematics Kit", category:"Maths Supplies", price:"Request price", tag:"Student essential", image:"https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=900&q=85", description:"Geometry boxes, rulers, compasses, protractors and mathematics teaching aids." },
  { id:9, name:"School Art & Craft Materials", category:"Art & Craft", price:"Request price", tag:"Creative learning", image:"https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=900&q=85", description:"Colouring, drawing, painting and craft materials for school activities." },
  { id:10, name:"Classroom Teaching Supplies", category:"Teaching Aids", price:"Request price", tag:"For classrooms", image:"https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=85", description:"Classroom charts, educational aids, demonstration tools and learning accessories." },
  { id:11, name:"Digital Laboratory Balance", category:"Lab Instruments", price:"Request price", tag:"Precision", image:"https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=85", description:"Precision weighing instrument for school, college and testing laboratories." },
  { id:12, name:"Laboratory Safety Essentials", category:"Lab Safety", price:"Request price", tag:"Safety first", image:"https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=900&q=85", description:"Protective eyewear, gloves, lab coats and other practical safety supplies." }
];
const categories = [
  { name:"Microscopes", icon:Microscope, count:"Student & digital" },
  { name:"Science Kits", icon:Atom, count:"Hands-on experiments" },
  { name:"Lab Glassware", icon:Beaker, count:"Beakers & flasks" },
  { name:"Physics Equipment", icon:SlidersHorizontal, count:"Physics practicals" },
  { name:"Chemistry Equipment", icon:FlaskConical, count:"Chemistry practicals" },
  { name:"Biology Models", icon:GraduationCap, count:"Models & charts" },
  { name:"Stationery", icon:PencilRuler, count:"Everyday school needs" },
  { name:"Maths Supplies", icon:Calculator, count:"Geometry & maths" },
  { name:"Art & Craft", icon:Palette, count:"Creative materials" },
  { name:"Teaching Aids", icon:BookOpen, count:"Classroom resources" },
  { name:"Lab Instruments", icon:ClipboardList, count:"Precision tools" },
  { name:"Lab Safety", icon:ShieldCheck, count:"Protective essentials" }
];
export default function Home() {
  const [query,setQuery] = useState("");
  const [category,setCategory] = useState("All");
  const [selected,setSelected] = useState<Product|null>(null);
  const [mobileOpen,setMobileOpen] = useState(false);
  const [waFormOpen,setWaFormOpen] = useState(false);
  const [customerName,setCustomerName] = useState("");
  const [customerPhone,setCustomerPhone] = useState("");
  const [customerOrg,setCustomerOrg] = useState("");
  const [customerNeed,setCustomerNeed] = useState("");
  const [customerMessage,setCustomerMessage] = useState("");
  const filtered = useMemo(() => products.filter(p =>
    (category==="All" || p.category===category) &&
    (p.name.toLowerCase().includes(query.toLowerCase()) || p.category.toLowerCase().includes(query.toLowerCase()))
  ),[query,category]);
  // Replace with Prime Lab World's WhatsApp number: country code + number, digits only.
  const whatsappNumber = "919876543210";
  const wa = (message:string) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  const submitWhatsAppEnquiry = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const message = [
      "Hello Prime Lab World, I would like to make an enquiry.",
      `Name: ${customerName}`,
      `Phone: ${customerPhone}`,
      `School / Institution: ${customerOrg || "Not provided"}`,
      `Product / Requirement: ${customerNeed}`,
      `Message: ${customerMessage || "Please contact me with details and quotation."}`
    ].join("\n");
    window.open(wa(message), "_blank", "noopener,noreferrer");
    setWaFormOpen(false);
  };
  return <main>
    <div className="topbar"><span>Precision for discovery. Quality for every laboratory.</span><span className="top-right">Need help? <a href="mailto:sales@primelabworld.com">sales@primelabworld.com</a></span></div>
    <header className="header wrap">
      <a className="brand" href="#"><span className="brand-mark"><FlaskConical size={23}/></span><span>Prime Lab World<span className="brand-dot">.</span><small>SCHOOL • SCIENCE • LAB SUPPLIES</small></span></a>
      <nav className={mobileOpen?"nav nav-open":"nav"}>
        <a href="#home" onClick={()=>setMobileOpen(false)}>Home</a><a href="#categories" onClick={()=>setMobileOpen(false)}>Categories</a><a href="#products" onClick={()=>setMobileOpen(false)}>Products</a><a href="#about" onClick={()=>setMobileOpen(false)}>About us</a><a href="#contact" onClick={()=>setMobileOpen(false)}>Contact</a>
      </nav>
      <div className="header-actions"><a className="quote-small" href="#whatsapp-enquiry" onClick={(e)=>{e.preventDefault();setWaFormOpen(true);}}>Request a quote <ArrowRight size={15}/></a><button className="menu-btn" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen?<X/>:<Menu/>}</button></div>
    </header>

    <section className="hero" id="home">
      <div className="hero-orb orb-one"/><div className="hero-orb orb-two"/>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><span/> YOUR PARTNER IN SCHOOL & SCIENTIFIC SUPPLIES</div>
          <h1>Equip your school.<br/><em>Inspire</em> discovery.</h1>
          <p>Discover school materials, educational models, science kits and dependable laboratory equipment — everything that helps learning move forward.</p>
          <div className="hero-buttons"><a className="btn-primary" href="#products">Explore products <ArrowRight size={17}/></a><a className="btn-ghost" href="#whatsapp-enquiry" onClick={(e)=>{e.preventDefault();setWaFormOpen(true);}}><MessageCircle size={17}/> Talk to an expert</a></div>
          <div className="hero-proof"><div className="proof-icon"><ShieldCheck size={18}/></div><span><b>Quality you can rely on</b><small>Support from selection to delivery</small></span><div className="proof-line"/><span><b>Made for every learner</b><small>Schools · Colleges · Laboratories</small></span></div>
        </div>
        <div className="hero-visual">
          <div className="hero-image"><div className="image-label"><span className="pulse"/> SCIENCE IN MOTION</div></div>
          <div className="floating-card float-top"><span className="float-icon"><Microscope size={20}/></span><span><b>Precision instruments</b><small>Tools for better results</small></span></div>
          <div className="floating-card float-bottom"><span className="float-check"><ShieldCheck size={20}/></span><span><b>Quality focused</b><small>Confidence in every detail</small></span></div>
          <div className="hero-ring"/>
        </div>
      </div>
      <div className="hero-bottom wrap"><span>SUPPORTING SCIENCE ACROSS</span><b>RESEARCH</b><i/> <b>EDUCATION</b><i/> <b>HEALTHCARE</b><i/> <b>INDUSTRY</b></div>
    </section>

    <section className="trust-strip"><div className="wrap trust-grid"><div><ShieldCheck/><span><b>Quality assured</b><small>Carefully selected products</small></span></div><div><Truck/><span><b>Delivery support</b><small>Across your region</small></span></div><div><Headphones/><span><b>Expert assistance</b><small>Help choosing the right fit</small></span></div><div><FlaskConical/><span><b>One complete destination</b><small>School & lab essentials</small></span></div></div></section>

    <section className="section wrap" id="categories">
      <div className="section-heading"><div><div className="eyebrow dark"><span/> EXPLORE OUR RANGE</div><h2>Everything your school & lab <em>needs.</em></h2><p>From classroom stationery to laboratory equipment, find it all in one place.</p></div><a className="text-link" href="#products">Browse all products <ArrowRight size={16}/></a></div>
      <div className="category-grid">{categories.map((c,i)=>{const Icon=c.icon;return <button key={c.name} className={`category-card cat-${i}`} onClick={()=>{setCategory(c.name);document.getElementById("products")?.scrollIntoView({behavior:"smooth"});}}><span className="category-icon"><Icon size={23}/></span><b>{c.name}</b><small>{c.count}</small><ArrowRight className="cat-arrow" size={17}/></button>})}</div>
    </section>

    <section className="products-section" id="products"><div className="wrap">
      <div className="section-heading"><div><div className="eyebrow dark"><span/> THE PRIME LAB WORLD COLLECTION</div><h2>Explore our <em>products.</em></h2><p>School supplies, teaching aids and laboratory essentials for every learning stage.</p></div><div className="product-tools"><label className="search-box"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products..."/></label></div></div>
      <div className="filter-row"><button className={category==="All"?"filter active":"filter"} onClick={()=>setCategory("All")}>All products</button>{categories.map(c=><button key={c.name} className={category===c.name?"filter active":"filter"} onClick={()=>setCategory(c.name)}>{c.name}</button>)}</div>
      <div className="product-grid">{filtered.map(p=><article className="product-card" key={p.id}><button className="product-image" onClick={()=>setSelected(p)} style={{backgroundImage:`url("${p.image}")`}} aria-label={`View ${p.name}`}><span className="product-tag">{p.tag}</span><span className="view-product">Quick view <ArrowRight size={14}/></span></button><div className="product-info"><small>{p.category}</small><h3>{p.name}</h3><div className="product-bottom"><b>{p.price}</b><button onClick={()=>setSelected(p)} className="enquire-btn">Enquire <ArrowRight size={15}/></button></div></div></article>)}</div>
      {filtered.length===0&&<div className="empty">No products found. Try another search.</div>}
    </div></section>

    <section className="feature-section wrap" id="about"><div className="feature-image"><div className="feature-stamp"><FlaskConical size={24}/><b>SCIENCE<br/>FORWARD</b></div></div><div className="feature-copy"><div className="eyebrow dark"><span/> WHY CHOOSE PRIME LAB WORLD</div><h2>More than supplies.<br/><em>A partner in learning.</em></h2><p>From classroom stationery to science practical kits and laboratory equipment, Prime Lab World supports schools, colleges and laboratories.</p><div className="feature-points"><div><span>01</span><b>Product guidance</b><small>Get help identifying equipment for your application.</small></div><div><span>02</span><b>Reliable essentials</b><small>Explore products for daily laboratory requirements.</small></div><div><span>03</span><b>Responsive support</b><small>Talk with our team about products and quotations.</small></div></div><a className="btn-primary" href="#contact">Talk with our team <ArrowRight size={16}/></a></div></section>

    <section className="cta-section" id="contact"><div className="wrap cta-inner"><div><div className="eyebrow"><span/> LET’S GET YOUR SCHOOL OR LAB EQUIPPED</div><h2>Looking for something<br/><em>specific?</em></h2><p>Tell us what your school, college or laboratory needs. Our team can help with product details and a tailored quotation.</p></div><div className="cta-actions"><a className="btn-white" href="#whatsapp-enquiry" onClick={(e)=>{e.preventDefault();setWaFormOpen(true);}}><MessageCircle size={18}/> Request a quote on WhatsApp</a><a className="cta-email" href="mailto:sales@primelabworld.com">Or email sales@primelabworld.com <ArrowRight size={15}/></a></div></div></section>

    <footer className="footer"><div className="wrap footer-main"><a className="brand footer-brand" href="#"><span className="brand-mark"><FlaskConical size={23}/></span><span>Prime Lab World<span className="brand-dot">.</span><small>SCHOOL • SCIENCE • LAB SUPPLIES</small></span></a><p>Supporting learning. Enabling discovery.<br/>Your partner for school and laboratory supplies.</p><div className="footer-links"><a href="#categories">Categories</a><a href="#products">Products</a><a href="#about">About</a><a href="#contact">Contact</a></div></div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} Prime Lab World. All rights reserved.</span><span>Designed for discovery <Atom size={14}/></span></div></footer>

    {selected&&<div className="modal-backdrop" onClick={()=>setSelected(null)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelected(null)}><X/></button><div className="modal-photo" style={{backgroundImage:`url("${selected.image}")`}}/><div className="modal-content"><small>{selected.category}</small><h2>{selected.name}</h2><p>{selected.description}</p><b>{selected.price}</b><a className="btn-primary" target="_blank" href={wa(`Hello, I am interested in ${selected.name}. Please share details and a quotation.`)}><MessageCircle size={17}/> Enquire on WhatsApp</a></div></div></div>}

    <button className="whatsapp-float" aria-label="Open WhatsApp enquiry form" onClick={()=>setWaFormOpen(true)}>
      <MessageCircle size={27} strokeWidth={2.4}/>
      <span className="whatsapp-float-label">Enquire on WhatsApp</span>
    </button>

    {waFormOpen && <div className="modal-backdrop enquiry-backdrop" onClick={()=>setWaFormOpen(false)}>
      <div className="enquiry-modal" id="whatsapp-enquiry" onClick={e=>e.stopPropagation()}>
        <button className="modal-close" aria-label="Close enquiry form" onClick={()=>setWaFormOpen(false)}><X/></button>
        <div className="enquiry-head">
          <span className="whatsapp-form-icon"><MessageCircle size={27}/></span>
          <div><span className="enquiry-kicker">PRIME LAB WORLD</span><h2>Send us an enquiry</h2><p>Fill in your details. WhatsApp will open with your enquiry ready to send.</p></div>
        </div>
        <form className="enquiry-form" onSubmit={submitWhatsAppEnquiry}>
          <label>Your name *<input required value={customerName} onChange={e=>setCustomerName(e.target.value)} placeholder="Enter your name"/></label>
          <label>Mobile number *<input required type="tel" pattern="[0-9+() -]{8,18}" value={customerPhone} onChange={e=>setCustomerPhone(e.target.value)} placeholder="Enter mobile number"/></label>
          <label>School / College / Institution<input value={customerOrg} onChange={e=>setCustomerOrg(e.target.value)} placeholder="Institution name (optional)"/></label>
          <label>Product or requirement *<input required value={customerNeed} onChange={e=>setCustomerNeed(e.target.value)} placeholder="e.g. Science kit, microscope, stationery"/></label>
          <label>Additional message<textarea rows={3} value={customerMessage} onChange={e=>setCustomerMessage(e.target.value)} placeholder="Quantity, class, board or other details (optional)"/></label>
          <button className="whatsapp-submit" type="submit"><MessageCircle size={19}/> Continue to WhatsApp <ArrowRight size={17}/></button>
          <small className="form-privacy">Your details will be added to the WhatsApp message. You will still need to press Send in WhatsApp.</small>
        </form>
      </div>
    </div>}

  </main>;
}