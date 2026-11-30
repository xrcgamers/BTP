export interface Foundation {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  animationStage: number;
}

export const foundations: Foundation[] = [
  {
    id: "identity-healing",
    number: "01",
    title: "Identity & Healing",
    shortTitle: "IDENTITY",
    description:
      "Creating space for pastors' children to grow in secure identity and experience healing from pressures and hidden struggles.",
    animationStage: 1,
  },
  {
    id: "personal-encounter",
    number: "02",
    title: "Personal Encounter",
    shortTitle: "ENCOUNTER",
    description:
      "Encouraging a personal relationship with God that moves beyond inherited ministry identity into personally owned faith.",
    animationStage: 2,
  },
  {
    id: "purpose-skills",
    number: "03",
    title: "Purpose & Skills",
    shortTitle: "PURPOSE",
    description:
      "Helping pastors' children recognize calling, develop practical skills and grow into purposeful service.",
    animationStage: 3,
  },
  {
    id: "restoration",
    number: "04",
    title: "Restoration",
    shortTitle: "RESTORATION",
    description:
      "Supporting restoration toward wholeness through discipleship, fellowship, mentorship and appropriate support.",
    animationStage: 4,
  },
  {
    id: "leadership",
    number: "05",
    title: "Leadership",
    shortTitle: "LEADERSHIP",
    description:
      "Equipping pastors' children with resilience, courage and leadership capacity for effective Gospel ministry.",
    animationStage: 5,
  },
];
