import alert from "@/assets/icons/alert.png";
import calendar from "@/assets/icons/calendar.png";
import camera from "@/assets/icons/camera.png";
import can from "@/assets/icons/can.png";
import circle_user from "@/assets/icons/circle-user.png";
import clock from "@/assets/icons/clock.png";
import condiments from "@/assets/icons/condiments.png";
import dashboard from "@/assets/icons/dashboard.png";
import ledger from "@/assets/icons/ledger.png";
import scanLine from "@/assets/icons/scan-line.png";
import setting from "@/assets/icons/setting.png";
import snacks from "@/assets/icons/snacks.png";
import trending_up from "@/assets/icons/trending-up.png";
import triangle_alert from "@/assets/icons/triangle-alert.png";

export const icons = {
  alert,
  setting,
  dashboard,
  scanLine,
  ledger,
  clock,
  triangle_alert,
  trending_up,
  condiments,
  snacks,
  camera,
  can,
  calendar,
  circle_user,
} as const;

export type IconKey = keyof typeof icons;
