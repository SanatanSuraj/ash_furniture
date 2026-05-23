import type { DetailedHTMLProps, HTMLAttributes } from "react";

type ImageSlotProps = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
  id?: string;
  shape?: "rect" | "rounded" | "circle" | "pill";
  radius?: string | number;
  mask?: string;
  fit?: "cover" | "contain" | "fill";
  position?: string;
  placeholder?: string;
  src?: string;
};

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "image-slot": ImageSlotProps;
    }
  }
}

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "image-slot": ImageSlotProps;
    }
  }
}

export {};
