"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

export default function OrderPage(){
  const [sent,setSent]=useState(false);
  function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();
    const data=new FormData(e.currentTarget);
    const lines=["Hi Houtekop, I'd like to place an order:","",`Name: ${data.get("name")}`,`Wood: ${data.get("wood")}`,`Quantity: ${data.get("quantity")}`,`Fulfilment: ${data.get("fulfilment")}`,`Suburb: ${data.get("suburb")||"N/A"}`,`Preferred date: ${data.get("date")||"Flexible"}`,`Stacking: ${data.get("stacking")}`,`Notes: ${data.get("notes")||"None"}`];
    setSent(true); window.open(`https://wa.me/27713540917?text=${encodeURIComponent(lines.join("\n"))}`,"_blank","noopener,noreferrer");
  }
  return <main className="order-page">
    <header className="order-nav"><Link href="/" className="back">← Back to Houtekop</Link><a href="tel:+27713540917">Need help? <b>071 354 0917</b></a></header>
    <section className="order-hero"><p className="eyebrow"><span/> Order online</p><h1>Let’s get your<br/><em>fire sorted.</em></h1><p>Complete the request below. It’ll open a ready-to-send WhatsApp message to our team, and we’ll confirm stock, delivery and your final price.</p></section>
    <section className="order-layout">
      <form onSubmit={submit} className="order-form">
        <div className="form-intro"><span>01</span><div><h2>Your order</h2><p>No payment is taken online. We’ll confirm everything with you personally.</p></div></div>
        <label>YOUR NAME<input name="name" required placeholder="e.g. Clint Abrahams"/></label>
        <div className="form-grid"><label>WOOD TYPE<select name="wood" required defaultValue=""><option value="" disabled>Select wood</option><option>Premium Firewood</option><option>Braaiwood</option><option>Wood Bundles</option><option>Not sure — please advise</option></select></label><label>QUANTITY<input name="quantity" required placeholder="e.g. 20 bags / 1 load"/></label></div>
        <fieldset><legend>COLLECTION OR DELIVERY?</legend><label className="choice"><input type="radio" name="fulfilment" value="Collect from Tokai" defaultChecked/><span><b>Collect</b><small>260 Main Road, Tokai</small></span></label><label className="choice"><input type="radio" name="fulfilment" value="Delivery requested"/><span><b>Delivery</b><small>Fee confirmed for your area</small></span></label></fieldset>
        <div className="form-grid"><label>DELIVERY SUBURB<input name="suburb" placeholder="Leave blank if collecting"/></label><label>PREFERRED DATE<input name="date" type="date"/></label></div>
        <fieldset><legend>NEED STACKING?</legend><label className="choice compact"><input type="radio" name="stacking" value="Yes"/><span><b>Yes, please</b></span></label><label className="choice compact"><input type="radio" name="stacking" value="No" defaultChecked/><span><b>No thanks</b></span></label></fieldset>
        <label>ANYTHING ELSE?<textarea name="notes" rows={4} placeholder="Access notes, preferred wood, questions..."/></label>
        <button className="button order-button" type="submit">Send order via WhatsApp <span>→</span></button>
        {sent&&<p className="sent">WhatsApp opened with your order. Review the message and tap Send to complete your request.</p>}
      </form>
      <aside className="order-aside"><div className="order-ring"><i/></div><p>WHAT HAPPENS NEXT</p><ol><li><b>We review your request</b><span>We check the stock and your delivery details.</span></li><li><b>We confirm your total</b><span>You’ll receive the price, delivery fee and timing.</span></li><li><b>We get you sorted</b><span>Collect from our yard or have it delivered.</span></li></ol><hr/><p>PREFER TO TALK?</p><a href="https://wa.me/27713540917" target="_blank" rel="noreferrer">WhatsApp us →</a></aside>
    </section>
  </main>
}
