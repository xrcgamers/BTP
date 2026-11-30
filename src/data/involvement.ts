export interface InvolvementPath {
  id: string;
  number: string;
  title: string;
  description: string;
  actionLabel: string;
  href: string;
}

export const involvementPaths: InvolvementPath[] = [
  {
    id: "connect",
    number: "01",
    title: "Connect",
    description:
      "Stay connected with Behind The Pulpit Ministry and discover opportunities for fellowship, discipleship and community.",
    actionLabel: "Contact BTP",
    href: "/contact",
  },
  {
    id: "participate",
    number: "02",
    title: "Participate",
    description:
      "Take part in BTP gatherings, camps, programs and other announced ministry activities.",
    actionLabel: "View events",
    href: "/events",
  },
  {
    id: "serve",
    number: "03",
    title: "Serve",
    description:
      "Explore opportunities to volunteer, contribute your skills and participate in practical ministry service.",
    actionLabel: "Talk to BTP",
    href: "/contact",
  },
  {
    id: "support",
    number: "04",
    title: "Support",
    description:
      "Support the work of BTP as it nurtures and equips pastors' children through its ministry programs.",
    actionLabel: "Give",
    href: "/donate",
  },
  {
    id: "partner",
    number: "05",
    title: "Partner",
    description:
      "Connect with BTP about ministry partnership and ways to work together toward its mission.",
    actionLabel: "Start a conversation",
    href: "/contact",
  },
];
