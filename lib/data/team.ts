import { Facebook, Linkedin } from "lucide-react"

// ============================================
// TEAM MEMBERS DATA
// Edit this file to add/modify team members
// ============================================

export interface TeamMember {
  id: string
  name: string
  position: string
  bio: string
  image: string // Path to image in /public folder
  social: {
    platform: "facebook" | "linkedin"
    url: string
  }[]
}

// Add or modify team members here
export const teamMembers: TeamMember[] = [
  {
    id: "ahmed-ali",
    name: "Ahmed Ali",
    position: "Co-Founder & Mechatronics Engineer",
    bio: "Ahmed Ali brings expertise in CAD design and mechanical engineering, specializing in Fusion 360 and product development.",
    image: "/tx1.png",
    social: [
      { platform: "facebook", url: "https://www.facebook.com/ahmed.ali50710/" },
      { platform: "linkedin", url: "https://www.linkedin.com/in/ahmed-ali-48685a234/" },
    ],
  },

  {
    id: "malik",
    name: "Mohamed Ali",
    position: "Projects Manager & Electrical Engineer",
    bio: "leads engineering teams to plan, design, and oversee complex technical projects, ensuring they align with organizational goals and are completed on time and within budget. ",
    image: "/tx22.png",
    social: [
      { platform: "facebook", url: "" },
      { platform: "linkedin", url: "https://www.linkedin.com/in/mohamed-ali-mba-111943155/" },
    ],
  },

  {
    id: "Ayman",
    name: "ayman",
    position: "Head Electrical Engineer",
    bio: "Embedded Systems and PCB Design Specialist with strong expertise in microcontroller programming and IoT solutions  Skilled in PLC programming, maintenance, troubleshooting, and upgrading industrial production line machinery.",
    image: "/tx4.png",
    social: [
      { platform: "facebook", url: "https://www.facebook.com/share/15bEE6AWb5G/" },
      { platform: "linkedin", url: "" },
    ],
  },

  // ============================================
  // ADD MORE TEAM MEMBERS BELOW
  // Copy the template and fill in the details:
  // ============================================
  // {
  //   id: "unique-id",
  //   name: "Team Member Name",
  //   position: "Job Title",
  //   bio: "Short biography about the team member.",
  //   image: "/team-member-photo.jpg", // Add photo to /public folder
  //   social: [
  //     { platform: "facebook", url: "https://facebook.com/..." },
  //     { platform: "linkedin", url: "https://linkedin.com/in/..." },
  //   ],
  // },
]

// Helper function to get social icon
export const getSocialIcon = (platform: "facebook" | "linkedin") => {
  switch (platform) {
    case "facebook":
      return Facebook
    case "linkedin":
      return Linkedin
    default:
      return Linkedin
  }
}
