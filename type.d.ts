import type { ImageSourcePropType } from "react-native";

declare global {
  interface AppTab {
    name: string;
    title: string;
    icon: ImageSourcePropType;
  }

  interface IndexCard {
    id: string;
    title?: string;
    value?: string | number;
    subTitle?: string;
    bgImg?: ImageSourcePropType;
    iconTint?: string;
    icon?: ImageSourcePropType;
    color: Array<string>;
    start?: { x: number; y: number };
    end?: { x: number; y: number };
  }

  interface CalendarEvent {
    id: string;
    title: string;
    icon?: ImageSourcePropType;
    date: string;
    time: string;
    description?: string;
  }

  interface Category {
    id: string;
    name: string;
    color: string;
    icon: ImageSourcePropType;
    stock: number;
  }

  interface TabIconProps {
    focused: boolean;
    icon: ImageSourcePropType;
  }

  interface ProductItem {
    id: string;
    name: string;
    description: string;
    price: number;
    stock: number;
    retail_price: number;
    surcharge: string; // input value (string for TextInput)
    expected_profit: number;
  }
}

export { };

