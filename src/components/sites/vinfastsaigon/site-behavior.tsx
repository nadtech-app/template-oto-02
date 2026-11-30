"use client";

import { useEffect } from "react";
import { Carousel, Fancybox } from "@fancyapps/ui";
import { Arrows } from "@fancyapps/ui/dist/carousel/carousel.arrows.js";
import { Autoplay } from "@fancyapps/ui/dist/carousel/carousel.autoplay.js";
import { Dots } from "@fancyapps/ui/dist/carousel/carousel.dots.js";
import { Lazyload } from "@fancyapps/ui/dist/carousel/carousel.lazyload.js";
import { Thumbs } from "@fancyapps/ui/dist/carousel/carousel.thumbs.js";

// Port of the source theme's home.js (jQuery/Bootstrap) to plain DOM, applied to the JSON-rendered content.
export function SiteBehavior({ bodyClass, pageKey, path }: { bodyClass: string; pageKey: string; path: string }) {
  useEffect(() => {
    const body = document.body;
    if (bodyClass) body.classList.add(bodyClass);
    const $ = <T extends Element = HTMLElement>(s: string, root: ParentNode = document) => [...root.querySelectorAll<T>(s)];

    // Carousels (same options as the source).
    const carousels = $(".f-carousel").flatMap((el) => {
      if (el.classList.contains("f-banner"))
        return [Carousel(el, { infinite: true, Dots: true, transition: "crossfade", Autoplay: { autoStart: false, showProgressbar: false, timeout: 5000 } }, { Autoplay, Lazyload, Arrows, Dots }).init()];
      if (el.classList.contains("f-product") || el.classList.contains("f-news"))
        return [Carousel(el, { slidesPerPage: 1, center: false, Dots: true }, { Arrows, Dots }).init()];
      if (pageKey === "productdetail" && el.id === "f-gallery")
        return [Carousel(el, { transition: "slide", Thumbs: { type: "classic", Carousel: { slidesPerPage: "auto", dragFree: false, vertical: false } } }, { Thumbs, Lazyload, Arrows }).init()];
      return [];
    });
    Fancybox.bind("[data-fancybox]");

    // Collapse long author/content blocks.
    $(".wrap-content").forEach((w) => {
      if (w.offsetHeight < (parseInt(w.dataset.height ?? "") || 400)) {
        w.querySelector(".detail-content")?.classList.remove("max-height-content");
        w.querySelector(".show-more")?.remove();
      }
    });

    const menu = document.getElementById("navbarMenu");
    const toggleMenu = (open = !menu?.classList.contains("show")) => {
      menu?.classList.toggle("show", open);
      body.classList.toggle("navbar-collapse-right", open);
    };

    let backdrop: HTMLDivElement | null = null;
    const openModal = (id: string, product?: string) => {
      const m = document.getElementById(id);
      if (!m) return;
      if (product !== undefined) {
        const input = m.querySelector<HTMLInputElement>('[data-field="productname"]');
        if (input) input.value = product;
      }
      m.style.display = "block";
      body.classList.add("modal-open");
      backdrop = document.createElement("div");
      backdrop.className = "modal-backdrop fade";
      body.append(backdrop);
      requestAnimationFrame(() => { m.classList.add("show"); backdrop?.classList.add("show"); });
    };
    const closeModals = () => {
      $(".modal.show").forEach((m) => { m.classList.remove("show"); m.style.display = ""; });
      body.classList.remove("modal-open");
      backdrop?.remove();
      backdrop = null;
    };

    const submit = (form: HTMLElement) => {
      for (const el of $<HTMLInputElement>("[data-field]", form)) {
        const v = el.value.trim();
        if (el.dataset.required && !v) { alert(`Vui lòng nhập ${el.dataset.title ?? ""}`); el.focus(); return; }
      }
      const policy = form.querySelector<HTMLInputElement>(".policy input");
      if (policy && !policy.checked) { alert("Vui lòng đồng ý với quy định và chính sách"); return; }
      // Demo only: no backend, always report success.
      alert("Gửi thông tin thành công. Chúng tôi sẽ liên hệ với bạn ngay");
      $<HTMLInputElement>("[data-field]", form).forEach((el) => (el.value = ""));
      closeModals();
    };

    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const hit = (s: string) => t.closest<HTMLElement>(s);
      if (hit("[data-toggle-menu]")) return toggleMenu();
      const chevron = hit(".navbar-nav .nav-link > i");
      if (chevron && window.innerWidth < 1200) { e.preventDefault(); chevron.closest("li")?.classList.toggle("show"); return; }
      if (hit("[data-bs-dismiss='modal']") || t.classList.contains("modal")) return closeModals();
      if (hit("#back-top")) return window.scrollTo({ top: 0, behavior: "smooth" });
      const more = hit(".wrap-content .show-more .btn");
      if (more) {
        const target = more.getAttribute("data-target");
        if (target) document.querySelector(target)?.querySelector(".detail-content")?.classList.remove("max-height-content");
        more.closest(".show-more")?.remove();
        return;
      }
      if (hit(".btn-testdrive")) return openModal("modalTestDrive");
      if (hit(".btn-booking")) {
        const product = hit(".product-item")?.dataset.name?.trim() ?? (hit(".product-info") ? document.querySelector(".page-title")?.textContent?.trim() : undefined);
        return openModal("modalBooking", product);
      }
      const send = hit(".form-booking .btn-sent, .box-booking .btn-sent, .contact-form .btn-primary, .box-form-contact .btn-primary");
      if (send) { e.preventDefault(); submit(send.closest<HTMLElement>(".form-booking, .box-booking, .contact-form, .box-form-contact")!); }
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeModals();
    const backTop = document.getElementById("back-top");
    const onScroll = () => {
      if (backTop) backTop.style.display = window.scrollY > 100 ? "block" : "none";
      body.classList.toggle("header-fixed", window.scrollY > 600);
    };

    onScroll();
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
      carousels.forEach((c) => c.destroy());
      Fancybox.unbind("[data-fancybox]");
      if (bodyClass) body.classList.remove(bodyClass);
      closeModals();
    };
  }, [bodyClass, pageKey, path]);

  return null;
}
