<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { useEventListener, useScroll } from "@vueuse/core";

const slantRef = ref<HTMLElement | null>(null);

/** Still used for `measure()` after resize. */
const slantScroll = useScroll(slantRef, { throttle: 0 });

/** Ignore mirrored updates so we don’t fight the source scroll. */
let syncing = false;

/**
 * Tuning (scroll logic only — no CSS):
 * - EPS: ignore sub-pixel parity drift between window and slant (↑ snappier feel → lower; ↑ smoother → higher).
 * - SLANT_SMOOTH: fraction of remaining gap closed each mirror frame (1 = instant; ~0.35–0.55 = responsive; lower = floatier).
 * - SNAP_NEAR: within this gap from target, snap in one step instead of lerping (higher = settle sooner).
 * - SNAP_MICRO: ignore corrections smaller than this after snap (noise floor).
 */
const EPS = 0.85;

/** Higher = mirror catches up to page scroll faster (each animation frame). */
const SLANT_SMOOTH = 0.42;

/** When this close to target, jump to exact position — avoids trailing lag at end of scroll. */
const SNAP_NEAR = 0.55;

/** Tiny leftover deltas below this are ignored after the snap zone. */
const SNAP_MICRO = 0.03;

let rafSlant: number | null = null;

/** Latest mapped scroll offset for #slant (axis below) while smoothing. */
let slantMirrorTarget = 0;
/** Rotated overflow often ends up on scrollLeft instead of scrollTop. */
let slantMirrorAxis: "x" | "y" = "y";
let slantMirrorRaf: number | null = null;

const prefersReducedMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function slantScrollRanges(el: HTMLElement): {
  rangeY: number;
  rangeX: number;
  axis: "x" | "y";
} {
  const rangeY = Math.max(0, el.scrollHeight - el.clientHeight);
  const rangeX = Math.max(0, el.scrollWidth - el.clientWidth);
  const axis = rangeX > rangeY ? "x" : "y";
  return { rangeY, rangeX, axis };
}

function slantScrollRange(): number {
  const el = slantRef.value;
  if (!el) return 0;
  const { axis, rangeX, rangeY } = slantScrollRanges(el);
  return axis === "x" ? rangeX : rangeY;
}

function windowScrollRange(): number {
  if (typeof document === "undefined") return 0;
  return Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight,
  );
}

function finishSync() {
  requestAnimationFrame(() => {
    syncing = false;
  });
}

function readSlantScroll(el: HTMLElement, axis: "x" | "y"): number {
  return axis === "x" ? el.scrollLeft : el.scrollTop;
}

function writeSlantScroll(
  el: HTMLElement,
  axis: "x" | "y",
  value: number,
): void {
  if (axis === "x") el.scrollLeft = value;
  else el.scrollTop = value;
}

function runSlantMirrorFrame() {
  const el = slantRef.value;
  if (!el) {
    slantMirrorRaf = null;
    return;
  }

  const axis = slantMirrorAxis;
  const cur = readSlantScroll(el, axis);
  const diff = slantMirrorTarget - cur;

  if (Math.abs(diff) < SNAP_NEAR) {
    if (Math.abs(diff) > SNAP_MICRO) {
      syncing = true;
      writeSlantScroll(el, axis, slantMirrorTarget);
      finishSync();
    }
    slantMirrorRaf = null;
    return;
  }

  syncing = true;
  writeSlantScroll(el, axis, cur + diff * SLANT_SMOOTH);
  finishSync();
  slantMirrorRaf = requestAnimationFrame(runSlantMirrorFrame);
}

function queueSlantMirror() {
  if (slantMirrorRaf != null) return;
  slantMirrorRaf = requestAnimationFrame(runSlantMirrorFrame);
}

function applySlantToWindow() {
  const el = slantRef.value;
  if (!el || syncing) return;
  const { axis, rangeY, rangeX } = slantScrollRanges(el);
  const sr = axis === "x" ? rangeX : rangeY;
  const wr = windowScrollRange();
  if (sr <= 0 || wr <= 0) return;
  const pos = readSlantScroll(el, axis);
  const target = (pos / sr) * wr;
  if (Math.abs(window.scrollY - target) < EPS) return;
  syncing = true;
  window.scrollTo({ top: target, left: 0, behavior: "auto" });
  finishSync();
}

/**
 * Window→slant must NOT bail out when `syncing` is true — during mirror rAFs the
 * document keeps scrolling and we still need to advance `slantMirrorTarget`.
 */
function applyWindowToSlant() {
  const el = slantRef.value;
  if (!el) return;

  const { axis, rangeY, rangeX } = slantScrollRanges(el);
  const sr = axis === "x" ? rangeX : rangeY;
  const wr = windowScrollRange();
  if (sr <= 0 || wr <= 0) return;

  slantMirrorAxis = axis;

  const target = (window.scrollY / wr) * sr;
  const cur = readSlantScroll(el, axis);
  if (Math.abs(cur - target) < EPS) return;

  if (prefersReducedMotion) {
    syncing = true;
    if (axis === "x") el.scrollTo({ left: target, top: 0, behavior: "auto" });
    else el.scrollTo({ top: target, left: 0, behavior: "auto" });
    finishSync();
    return;
  }

  slantMirrorTarget = target;
  queueSlantMirror();
}

useEventListener(
  slantRef,
  "scroll",
  () => {
    if (syncing) return;
    if (rafSlant != null) cancelAnimationFrame(rafSlant);
    rafSlant = requestAnimationFrame(() => {
      rafSlant = null;
      applySlantToWindow();
    });
  },
  { passive: true },
);

/** No extra rAF here — applies target immediately so slant tracks wheel/trackpad with less latency. */
useEventListener(window, "scroll", applyWindowToSlant, { passive: true });

useEventListener(window, "resize", () => {
  slantScroll.measure?.();
});

onMounted(() => {
  requestAnimationFrame(() => {
    applyWindowToSlant();
  });
});

onBeforeUnmount(() => {
  if (rafSlant != null) cancelAnimationFrame(rafSlant);
  if (slantMirrorRaf != null) cancelAnimationFrame(slantMirrorRaf);
});
</script>
<template>
  <div class="relative min-h-screen">
    <div
      class="container mx-auto w-5/6 max-w-6xl pb-16 pl-[min(42vw,18rem)] pt-8 md:pl-[min(38vw,16rem)]"
    >
      <div id="base-text" class="text-3xl leading-loose tracking-loose">
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam quis
          tellus sollicitudin, dignissim turpis in, hendrerit leo. Nunc nisl
          turpis, venenatis non felis ac, tincidunt mollis sem. Praesent
          venenatis et tellus a efficitur. Aliquam vel faucibus leo. Curabitur
          quis vehicula est. Duis sed ex lorem. Praesent vel viverra nisi.
          Integer maximus auctor lectus, nec aliquet massa bibendum sit amet.
          Proin id feugiat velit, vitae tristique odio. Fusce condimentum lectus
          non blandit feugiat. Nullam ornare odio sed dapibus faucibus. Vivamus
          iaculis, enim eget efficitur tincidunt, justo quam fringilla nibh,
          quis ultricies ante tortor eget justo. Quisque mollis nisi dolor,
          dapibus faucibus leo dignissim at.
        </p>
        <p>
          Donec varius nec mauris ut tempus. Aenean at ligula ante. Etiam
          tincidunt, est et sollicitudin interdum, ligula urna congue ante, sed
          mattis felis eros id sapien. Donec semper risus eu ullamcorper
          gravida. Nam sapien eros, auctor et suscipit ac, cursus convallis
          massa. Etiam est tortor, suscipit vel enim in, vestibulum consequat
          lectus. Vestibulum luctus, ante vitae volutpat blandit, lectus mi
          pellentesque elit, non ornare sem erat in sem. Vivamus consequat
          rhoncus quam vel porttitor. Sed tristique convallis efficitur. Lorem
          ipsum dolor sit amet, consectetur adipiscing elit. Vivamus eu velit ac
          neque efficitur pulvinar. Suspendisse potenti. Nullam nisl felis,
          ullamcorper at aliquam non, sagittis faucibus turpis.
        </p>
        <p>
          Maecenas molestie fringilla ultrices. Pellentesque vel elit malesuada,
          dignissim tellus vitae, bibendum sem. Aliquam vitae tristique felis.
          Aliquam tempor rutrum nunc fermentum scelerisque. Fusce molestie, enim
          a dapibus auctor, massa odio sollicitudin nibh, nec imperdiet enim
          odio vitae nibh. Aenean ultrices turpis ut velit laoreet, a convallis
          libero faucibus. Nulla at fringilla quam, sodales euismod dui. Mauris
          vitae tincidunt turpis. Aenean ullamcorper vel mauris quis malesuada.
          Sed imperdiet finibus libero, quis congue libero varius ac. Ut tempus
          volutpat mi. Pellentesque eu dictum neque.
        </p>
        <p>
          Vivamus vel lorem rhoncus, consequat arcu eu, laoreet metus.
          Suspendisse potenti. Class aptent taciti sociosqu ad litora torquent
          per conubia nostra, per inceptos himenaeos. Duis faucibus molestie
          cursus. Maecenas ut hendrerit velit, vel cursus lacus. Sed pharetra
          risus id pretium feugiat. Quisque vulputate ligula turpis.
        </p>
        <p>
          Integer in turpis nisi. In et commodo tellus, ut semper dui. Curabitur
          pharetra risus tortor, ac placerat ligula ultrices ac. Aliquam erat
          volutpat. Donec commodo volutpat leo at placerat. In id tellus
          convallis, tempus tortor a, feugiat dolor. Aliquam magna quam, porta
          eu sapien id, facilisis vestibulum mi.
        </p>
        <p>
          Integer in turpis nisi. In et commodo tellus, ut semper dui. Curabitur
          pharetra risus tortor, ac placerat ligula ultrices ac. Aliquam erat
          volutpat. Donec commodo volutpat leo at placerat. In id tellus
          convallis, tempus tortor a, feugiat dolor. Aliquam magna quam, porta
          eu sapien id, facilisis vestibulum mi.
        </p>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam quis
          tellus sollicitudin, dignissim turpis in, hendrerit leo. Nunc nisl
          turpis, venenatis non felis ac, tincidunt mollis sem. Praesent
          venenatis et tellus a efficitur. Aliquam vel faucibus leo. Curabitur
          quis vehicula est. Duis sed ex lorem. Praesent vel viverra nisi.
          Integer maximus auctor lectus, nec aliquet massa bibendum sit amet.
          Proin id feugiat velit, vitae tristique odio. Fusce condimentum lectus
          non blandit feugiat. Nullam ornare odio sed dapibus faucibus. Vivamus
          iaculis, enim eget efficitur tincidunt, justo quam fringilla nibh,
          quis ultricies ante tortor eget justo. Quisque mollis nisi dolor,
          dapibus faucibus leo dignissim at.
        </p>
        <p>
          Donec varius nec mauris ut tempus. Aenean at ligula ante. Etiam
          tincidunt, est et sollicitudin interdum, ligula urna congue ante, sed
          mattis felis eros id sapien. Donec semper risus eu ullamcorper
          gravida. Nam sapien eros, auctor et suscipit ac, cursus convallis
          massa. Etiam est tortor, suscipit vel enim in, vestibulum consequat
          lectus. Vestibulum luctus, ante vitae volutpat blandit, lectus mi
          pellentesque elit, non ornare sem erat in sem. Vivamus consequat
          rhoncus quam vel porttitor. Sed tristique convallis efficitur. Lorem
          ipsum dolor sit amet, consectetur adipiscing elit. Vivamus eu velit ac
          neque efficitur pulvinar. Suspendisse potenti. Nullam nisl felis,
          ullamcorper at aliquam non, sagittis faucibus turpis.
        </p>
        <p>
          Maecenas molestie fringilla ultrices. Pellentesque vel elit malesuada,
          dignissim tellus vitae, bibendum sem. Aliquam vitae tristique felis.
          Aliquam tempor rutrum nunc fermentum scelerisque. Fusce molestie, enim
          a dapibus auctor, massa odio sollicitudin nibh, nec imperdiet enim
          odio vitae nibh. Aenean ultrices turpis ut velit laoreet, a convallis
          libero faucibus. Nulla at fringilla quam, sodales euismod dui. Mauris
          vitae tincidunt turpis. Aenean ullamcorper vel mauris quis malesuada.
          Sed imperdiet finibus libero, quis congue libero varius ac. Ut tempus
          volutpat mi. Pellentesque eu dictum neque.
        </p>
        <p>
          Vivamus vel lorem rhoncus, consequat arcu eu, laoreet metus.
          Suspendisse potenti. Class aptent taciti sociosqu ad litora torquent
          per conubia nostra, per inceptos himenaeos. Duis faucibus molestie
          cursus. Maecenas ut hendrerit velit, vel cursus lacus. Sed pharetra
          risus id pretium feugiat. Quisque vulputate ligula turpis.
        </p>
        <p>
          Integer in turpis nisi. In et commodo tellus, ut semper dui. Curabitur
          pharetra risus tortor, ac placerat ligula ultrices ac. Aliquam erat
          volutpat. Donec commodo volutpat leo at placerat. In id tellus
          convallis, tempus tortor a, feugiat dolor. Aliquam magna quam, porta
          eu sapien id, facilisis vestibulum mi.
        </p>
        <p>
          Integer in turpis nisi. In et commodo tellus, ut semper dui. Curabitur
          pharetra risus tortor, ac placerat ligula ultrices ac. Aliquam erat
          volutpat. Donec commodo volutpat leo at placerat. In id tellus
          convallis, tempus tortor a, feugiat dolor. Aliquam magna quam, porta
          eu sapien id, facilisis vestibulum mi.
        </p>
      </div>
    </div>

    <div
      ref="slantRef"
      id="slant"
      class="fixed -z-1 inset-y-0 left-0 flex h-[200dvh] top-[100vh] pointer-events-none overflow-auto px-4 flex-col flex-nowrap -rotate-90 origin-top-left items-start gap-10 text-6xl leading-loose tracking-loose font-mono text-red-500"
    >
      <p class="">
        Vivamus vel lorem rhoncus, consequat arcu eu, laoreet metus. Suspendisse
        potenti. Class aptent taciti sociosqu ad litora torquent per conubia
        nostra, per inceptos himenaeos.
      </p>
      <p class="">
        Integer in turpis nisi. In et commodo tellus, ut semper dui. Curabitur
        pharetra risus tortor, ac placerat ligula ultrices ac. Aliquam erat
        volutpat. Donec commodo volutpat leo at placerat.
      </p>
      <p class="">
        Vivamus vel lorem rhoncus, consequat arcu eu, laoreet metus. Suspendisse
        potenti. Class aptent taciti sociosqu ad litora torquent per conubia
        nostra, per inceptos himenaeos.
      </p>
      <p class="">
        Integer in turpis nisi. In et commodo tellus, ut semper dui. Curabitur
        pharetra risus tortor, ac placerat ligula ultrices ac. Aliquam erat
        volutpat. Donec commodo volutpat leo at placerat.
      </p>
      <p class="">
        Vivamus vel lorem rhoncus, consequat arcu eu, laoreet metus. Suspendisse
        potenti. Class aptent taciti sociosqu ad litora torquent per conubia
        nostra, per inceptos himenaeos.
      </p>
      <p class="">
        Integer in turpis nisi. In et commodo tellus, ut semper dui. Curabitur
        pharetra risus tortor, ac placerat ligula ultrices ac. Aliquam erat
        volutpat. Donec commodo volutpat leo at placerat.
      </p>
    </div>
  </div>
</template>

<style scoped>
#slant {
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
}
</style>
