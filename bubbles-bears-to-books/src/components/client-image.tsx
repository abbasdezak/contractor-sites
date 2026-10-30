import Image, { type ImageProps } from "next/image";
import { imageVariants } from "@/lib/image-variants";
import { preload } from "react-dom";

/** Select a local, proportionate WebP derivative without a runtime image service. */
export default function ClientImage({ priority, loading, fetchPriority, sizes, ...props }: ImageProps) {
  const srcSet = typeof props.src === "string" ? imageVariants[props.src] : undefined;
  const avifNames=["southpointe-hero","imperial-infant-room","southpointe-exterior"];
  const avifName=typeof props.src==="string"?avifNames.find(name=>props.src===`/images/${name}.webp`):undefined;
  const avifSrcSet=avifName?[480,800,1200].map(width=>`/images/${avifName}-${width}.avif ${width}w`).join(", "):undefined;
  if(priority && typeof props.src === "string") preload(props.src,{as:"image",type:avifSrcSet?"image/avif":undefined,imageSrcSet:avifSrcSet||srcSet,imageSizes:sizes||"100vw",fetchPriority:"high"});
  const image = <Image {...props} alt={props.alt} sizes={sizes} loading={priority ? "eager" : loading ?? "lazy"} fetchPriority={priority ? "high" : fetchPriority ?? "low"} />;
  if (!srcSet) return image;
  return <picture style={{ display: "contents" }}>{avifSrcSet&&<source type="image/avif" srcSet={avifSrcSet} sizes={sizes||"100vw"}/>}<source type="image/webp" srcSet={srcSet} sizes={sizes || "100vw"} />{image}</picture>;
}
