import { MessageCircle, Phone } from "lucide-react";
import site from "@/data/site.json";
export function FloatingContact() { const c=site.contact; return <div className="fixed bottom-5 right-4 z-30 flex flex-col gap-3"><a aria-label="Zalo" href={c.zalo} className="grid size-12 place-items-center rounded-full bg-sky-500 text-white shadow-lg"><MessageCircle/></a><a aria-label="Gọi điện" href={`tel:${c.phone}`} className="grid size-12 place-items-center rounded-full bg-green-600 text-white shadow-lg"><Phone/></a></div>; }
