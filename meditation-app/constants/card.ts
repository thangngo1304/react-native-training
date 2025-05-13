import { ButtonVariant, TextButtonVariant } from "./button";

export type TextCardVariant = "primary" | "secondary";

export const TEXT_CARD_VARIANT = {
  primary: "primary" as TextCardVariant,
  secondary: "secondary" as TextCardVariant,
};

export const BUTTON_VARIANT = {
  quinary: "quinary" as ButtonVariant,
  senary: "senary" as ButtonVariant,
};

export const TEXT_BUTTON_VARIANT = {
  primary: "primary" as TextButtonVariant,
  secondary: "secondary" as TextButtonVariant,
};

export const bootCardList = [
  {
    id: 1,
    title: "Basics",
    subTitle: "course",
    image: require("../assets/images/carditem-1.png"),
    textButtonVariant: TEXT_BUTTON_VARIANT.secondary,
    buttonVariant: BUTTON_VARIANT.quinary,
    textCardVariant: TEXT_CARD_VARIANT.primary,
  },
  {
    id: 2,
    title: "Relaxation",
    subTitle: "music",
    image: require("../assets/images/carditem-2.png"),
    textButtonVariant: TEXT_BUTTON_VARIANT.primary,
    buttonVariant: BUTTON_VARIANT.senary,
    textCardVariant: TEXT_CARD_VARIANT.secondary,
  },
];
