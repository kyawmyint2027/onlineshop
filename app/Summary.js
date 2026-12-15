import { money } from "../lib/store";

export default function Summary({ subtotal, deliveryFee, config }) {
  return (
    <div className="summary">
      <div><span>ပစ္စည်းတန်ဖိုး</span><span>{money(subtotal, config)}</span></div>
      <div><span>ပို့ခ</span><span>{deliveryFee === 0 ? "အခမဲ့" : money(deliveryFee, config)}</span></div>
      <div className="total"><span>စုစုပေါင်း</span><span>{money(subtotal + deliveryFee, config)}</span></div>
    </div>
  );
}
