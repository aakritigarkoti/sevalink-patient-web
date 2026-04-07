export const homecareServices = [
  {
    id: "nursing",
    name: "Nursing Care",
    description: "Professional nursing assistance at home.",
  },
  {
    id: "physiotherapy",
    name: "Physiotherapy",
    description: "Rehabilitation and mobility support sessions.",
  },
  {
    id: "diabetes-management",
    name: "Diabetes Management",
    description: "Monitoring and routine diabetes care support.",
  },
  {
    id: "post-operative-care",
    name: "Post-Operative Care",
    description: "Recovery support after surgery at home.",
  },
  {
    id: "mental-health",
    name: "Mental Health Support",
    description: "At-home counseling and emotional care sessions.",
  },
  {
    id: "elder-care",
    name: "Elder Care",
    description: "Daily and periodic assistance for senior patients.",
  },
] as const;

export type HomecareService = (typeof homecareServices)[number];

export const providersData: Record<
  string,
  Array<{
    id: string;
    name: string;
    experience: string;
    rating: number;
  }>
> = {
  nursing: [
    { id: "p1", name: "Anjali Kumar", experience: "8 years", rating: 4.9 },
    { id: "p2", name: "Priya Singh", experience: "6 years", rating: 4.8 },
    { id: "p3", name: "Neha Patel", experience: "10 years", rating: 4.9 },
  ],
  physiotherapy: [
    { id: "p4", name: "Rakesh Sharma", experience: "12 years", rating: 4.9 },
    { id: "p5", name: "Deepak Verma", experience: "9 years", rating: 4.7 },
  ],
  "diabetes-management": [
    { id: "p6", name: "Dr. Meera Gupta", experience: "15 years", rating: 4.9 },
    { id: "p7", name: "Dr. Arjun Das", experience: "11 years", rating: 4.8 },
  ],
  "post-operative-care": [
    { id: "p8", name: "Sanjana Malhotra", experience: "13 years", rating: 4.9 },
    { id: "p9", name: "Vikram Singh", experience: "10 years", rating: 4.8 },
  ],
  "mental-health": [
    { id: "p10", name: "Dr. Asha Joshi", experience: "14 years", rating: 4.9 },
    { id: "p11", name: "Dr. Rohit Mehta", experience: "9 years", rating: 4.7 },
  ],
  "elder-care": [
    { id: "p12", name: "Savitri Devi", experience: "16 years", rating: 4.9 },
    { id: "p13", name: "Kapil Nair", experience: "8 years", rating: 4.8 },
  ],
};
