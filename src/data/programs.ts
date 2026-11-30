export interface Program {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  imageId?: string;
}

export const programs: Program[] = [
  {
    id: "mentorship",
    number: "01",
    title: "Mentorship",
    shortTitle: "MENTORSHIP",
    description:
      "Intentional relationships that encourage pastors' children as they navigate identity, calling, growth and ministry life.",
  },
  {
    id: "discipleship",
    number: "02",
    title: "Discipleship",
    shortTitle: "DISCIPLESHIP",
    description:
      "Christ-centered formation that helps pastors' children deepen personal faith, conviction and commitment to God.",
  },
  {
    id: "fellowship",
    number: "03",
    title: "Fellowship",
    shortTitle: "FELLOWSHIP",
    description:
      "Meaningful community where pastors' children can connect, share, encourage one another and grow together.",
  },
  {
    id: "counseling-support",
    number: "04",
    title: "Counseling & Support",
    shortTitle: "SUPPORT",
    description:
      "A supportive environment for addressing pressures, personal struggles, restoration and healthy growth.",
  },
  {
    id: "teaching-ministry-development",
    number: "05",
    title: "Teaching & Practical Ministry Development",
    shortTitle: "DEVELOPMENT",
    description:
      "Teaching and practical development that strengthen ministry understanding, useful skills and readiness to serve.",
  },
  {
    id: "camps",
    number: "06",
    title: "Camps",
    shortTitle: "CAMPS",
    description:
      "Dedicated gatherings that create space for fellowship, teaching, reflection, encounter and shared experiences.",
  },
  {
    id: "volunteering",
    number: "07",
    title: "Volunteering",
    shortTitle: "SERVICE",
    description:
      "Opportunities to participate in services across churches and put gifts, skills and commitment into practice.",
  },
];
