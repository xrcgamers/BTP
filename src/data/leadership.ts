export interface Leader {
  id: string;
  name: string;
  role: string;
  description: string;
  imageId?: string;
}

export const leadership: Leader[] = [
  {
    id: "agaba-shalom",
    name: "Ps. Agaba Shalom",
    role: "Vision Bearer",
    description:
      "Provides overall spiritual and visionary direction, safeguards the ministry's identity and purpose, and gives strategic guidance on major decisions and initiatives.",
  },
  {
    id: "jasper-blessed-kaweesa",
    name: "Ps. Jasper Blessed Kaweesa",
    role: "Managing Director",
    description:
      "Coordinates ministry operations and works with the Vision Bearer in leading the planning, development, and execution of programs, events, camps, and activities.",
  },
  {
    id: "magezi-samuel-ssewanyana",
    name: "Ap. Magezi Samuel Ssewanyana",
    role: "Publicity, Discipleship & Prayer Programs",
    description:
      "Leads efforts to reach and mobilize pastors' children, grow membership, coordinate discipleship, and develop prayer programs and initiatives.",
  },
  {
    id: "marius-kaweesa",
    name: "Min. Marius Kaweesa",
    role: "Media & Communications",
    description:
      "Oversees ministry communication, media content, documentation, announcements, and the public presentation of Behind The Pulpit.",
  },
  {
    id: "kwagala-doreen",
    name: "Madam Kwagala Doreen",
    role: "Publicity, Treasurer & Discipleship",
    description:
      "Supports outreach and membership growth, contributes to discipleship, and oversees financial records, accountability, and stewardship.",
  },
  {
    id: "kitiibwa-suzan",
    name: "Min. Kitiibwa Suzan",
    role: "Secretary",
    description:
      "Manages official records, minutes, correspondence, administrative documentation, and other essential ministry records.",
  },
];
