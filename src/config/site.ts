export const site = {
  name: "Behind The Pulpit Ministry",
  shortName: "BTP",
  motto: "From Pressure to Identity, Healing & Purpose.",
  description:
    "A Christ-centered ministry for the restoration, discipleship and empowerment of pastors' children.",
  defaultTitle: "Behind The Pulpit Ministry",
  titleTemplate: "%s | Behind The Pulpit Ministry",
  locale: "en_UG",
  country: "Uganda",
  url: import.meta.env.VITE_SITE_URL?.replace(/\/$/, "") || "",
} as const;
