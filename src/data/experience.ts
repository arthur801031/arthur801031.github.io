export interface Role {
  title: string;
  periods: string[];
}

export interface Experience {
  organization: string;
  logo?: string;
  roles: Role[];
}

export const experiences: Experience[] = [
  {
    organization: "Google DeepMind",
    logo: "/images/logos/deepmind.png",
    roles: [
      {
        title: "Student Researcher",
        periods: ["Jun. 25 – Dec. 25", "Jun. 26 – Nov. 26"],
      },
    ],
  },
  {
    organization: "USC RESL",
    logo: "/images/logos/usc.png",
    roles: [
      { title: "Ph.D. Researcher", periods: ["Aug. 23 – Present"] },
      { title: "Research Assistant", periods: ["Jan. 21 – May 23"] },
    ],
  },
  {
    organization: "Amazon Robotics",
    logo: "/images/logos/amazon-robotics.png",
    roles: [{ title: "Applied Scientist Intern", periods: ["May 23 – Aug. 23"] }],
  },
  {
    organization: "Academia Sinica",
    logo: "/images/logos/academia-sinica.png",
    roles: [{ title: "Research Assistant", periods: ["Jan. 19 – Dec. 20"] }],
  },
];
