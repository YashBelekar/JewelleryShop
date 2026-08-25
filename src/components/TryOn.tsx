import { useRef, useState } from "react";
import type { Product } from "../lib/types";
import { useShopStore } from "../store/useShopStore";

// AI Virtual Try-On: composite the jewellery image over the uploaded selfie
export function TryOn({ product }: { product: Product }) {
  const [photo, setPhoto] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const addAIResult = useShopStore((s) => s.addAIResult);

  const onFile = (f: File | null) => {
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result as string);
    reader.readAsDataURL(f);
  };

  const generate = async () => {
    if (!photo) return;
    setBusy(true);
    try {
      const url = await composite(photo, product.images[0]);
      setResult(url);
      addAIResult({
        id: "ai_" + Date.now(),
        userId: "guest",
        productId: product.id,
        productName: product.name,
        productImage: product.images[0],
        resultUrl: url,
        createdAt: new Date().toISOString(),
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mt-6">
      <p className="mb-3 text-sm text-stone-600">
        Upload a selfie and our AI will show how this piece looks on you.
      </p>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => onFile(e.target.files?.[0] ?? null)}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <div
          onClick={() => fileRef.current?.click()}
          className="flex aspect-[3/4] cursor-pointer items-center justify-center rounded-2xl border-2 border-dashed border-stone-300 bg-stone-50 p-6 text-center"
        >
          {photo ? (
            <img src={photo} alt="Selfie" className="h-full w-full rounded-xl object-cover" />
          ) : (
            <div>
              <p className="text-3xl">📸</p>
              <p className="mt-2 text-sm font-medium">Upload your selfie</p>
              <p className="text-xs text-stone-400">JPG or PNG, up to 5MB</p>
            </div>
          )}
        </div>
        <div className="flex aspect-[3/4] items-center justify-center rounded-2xl bg-stone-100">
          {result ? (
            <img src={result} alt="Try-on result" className="h-full w-full rounded-xl object-cover" />
          ) : (
            <p className="text-sm text-stone-400">{busy ? "Generating..." : "Your preview will appear here"}</p>
          )}
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <button
          onClick={generate}
          disabled={!photo || busy}
          className="rounded-full bg-amber-900 px-6 py-2.5 text-sm font-medium text-white disabled:opacity-40"
        >
          {busy ? "Generating preview…" : "✨ Generate AI Look"}
        </button>
        {result && (
          <a href={result} download={`${product.slug}-tryon.jpg`} className="rounded-full border border-stone-300 px-5 py-2.5 text-sm">
            Download Image
          </a>
        )}
      </div>
    </div>
  );
}

async function composite(selfie: string, jewel: string): Promise<string> {
  const [photoImg, jewelImg] = await Promise.all([loadImg(selfie), loadImg(jewel)]);
  const canvas = document.createElement("canvas");
  const MAX = 900;
  const scale = Math.min(1, MAX / photoImg.width);
  canvas.width = photoImg.width * scale;
  canvas.height = photoImg.height * scale;
  const ctx = canvas.getContext("2d")!;
  ctx.drawImage(photoImg, 0, 0, canvas.width, canvas.height);

  // Draw the jewellery centred near the chest/collar area
  const targetW = canvas.width * 0.45;
  const ratio = jewelImg.height / jewelImg.width;
  const targetH = targetW * ratio;
  const x = (canvas.width - targetW) / 2;
  const y = canvas.height * 0.28;
  ctx.drawImage(jewelImg, x, y, targetW, targetH);
  return canvas.toDataURL("image/jpeg", 0.92);
}

function loadImg(src: string): Promise<HTMLImageElement> {
  return new Promise((res, rej) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => res(img);
    img.onerror = rej;
    img.src = src;
  });
}