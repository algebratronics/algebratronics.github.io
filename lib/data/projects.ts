// ============================================
// PORTFOLIO PROJECTS DATA
// Edit this file to add/modify projects
// ============================================

export type ProjectCategory =
  | "PCB Design"
  | "CAD/Prototyping"
  | "Embedded Systems"
  | "Construction Management"
  | "MEP"
  | "Industrial Automation"
  | "Engineering Solutions"

export interface Project {
  id: string
  title: string
  category: ProjectCategory
  description: string
  image: string // Main image path in /public folder
  featured: boolean // Show on homepage (true/false)
  gallery?: string[] // Array of gallery image paths
}

// Add or modify projects hereh
export const projects: Project[] = [
  // --- R&D / Electronics / Prototyping ---
{
    id: "Algebratronics-2c39b1",
    title: "Advanced Aging and Feeding Systems",
    category: "Engineering Solutions",
    description: "This engineering diagram illustrates an integrated \"Aging Line & Feeding Line\" system, a critical process common in the food and beverage industry for stabilizing and conditioning products before final processing. Our engineering team successfully delivered this comprehensive solution, managing complex fluid handling and process control.",
    image: "Algebratronics-2c39b1_img_AgACAgQA.jpg",
    featured: true,
    gallery: [
      "Algebratronics-2c39b1_gallery_AgACAgQA_297b.jpg",
      "Algebratronics-2c39b1_gallery_AgACAgQA_59df.jpg",
    ],
  },
    {
    id: "Algebratronics-066db3",
    title: "Fully Automated Centralized CIP Station 7th Stage",
    category: "Engineering Solutions",
    description: "To maintain the highest hygiene standards for the 16-tank Aging & Feeding Line (Image_0.png) and its associated pasteurization system, our team engineered a high-performance, Centralized CIP (Clean-In-Place) Station. This system is designed to provide thorough, repeatable, and verifiable cleaning of all internal surfaces without dismantling the extensive piping network.",
    image: "Algebratronics-066db3_img_AgACAgQA.jpg",
    featured: true,
    gallery: [
      "Algebratronics-066db3_gallery_AgACAgQA_3c96.jpg",
    ],
  },
/*  {
    id: "Algebratronics-fcd588",
    title: "Boat Design",
    category: "CAD/Prototyping",
    description: "Designing the internal and external structure for a light weight racing dinghy, involves creating the main components(Hull Sides, Bottom Cut Files, Bulkhead, spine, Deck Cut Files creation and Adjustment), It also includes designing the construction bulk jigs and arranging (Nesting) the cutting files relative to the 1200*3400 panels, as well as creating the assembly instructions.",
    image: "Algebratronics-fcd588_img_AgACAgQA.jpg",
    featured: false,
    gallery: [],
  },*/
 /* {
    id: "Algebratronics-ab1f04",
    title: "Airboat 2",
    category: "CAD/Prototyping",
    description: "This high-performance HDPE Airboat prototype showcases advanced engineering in maritime design. Utilizing High-Density Polyethylene for its superior impact resistance and low-friction hull, the build balances durability with agility. This project highlights my expertise in rapid prototyping, CNC fabrication, and optimizing power-to-weight ratios for extreme shallow-water environments.",
    image: "Algebratronics-ab1f04_img_AgACAgQA.jpg",
    featured: true,
    gallery: [
      "Algebratronics-ab1f04_gallery_AgACAgQA_3a2c.jpg",
      "Algebratronics-ab1f04_gallery_AgACAgQA_e623.jpg",
      "Algebratronics-ab1f04_gallery_AgACAgQA_e9db.jpg",
      "Algebratronics-ab1f04_gallery_AgACAgQA_57bf.jpg",
      "Algebratronics-ab1f04_gallery_AgACAgQA_70e5.jpg",
    ],
  },*/

  {
    id: "Algebratronics-c3d60c",
    title: "peristaltic  pump",
    category: "CAD/Prototyping",
    description: "This peristaltic pump prototype demonstrates precision fluid handling through innovative positive displacement engineering. Designed for contamination-free delivery, it utilizes a rotating roller mechanism to compress flexible tubing, ensuring accurate flow rates. This project highlights my proficiency in mechanical assembly, custom motor integration, and designing for medical or chemical applications.",
    image: "Algebratronics-c3d60c_img_AgACAgQA.jpg",
    featured: false,
    gallery: [
      "Algebratronics-c3d60c_gallery_AgACAgQA_6d15.jpg",
      "Algebratronics-c3d60c_gallery_AgACAgQA_6da1.jpg",
      "Algebratronics-c3d60c_gallery_AgACAgQA_f7e7.jpg",
    ],
  },
  {
    id: "Algebratronics-1fd2e7",
    title: "DC Magnetic Coupling Pump",
    category: "CAD/Prototyping",
    description: "This DC Magnetic Coupling Pump prototype demonstrates a seamlless design engineered for zero-leakage precision. By utilizing a magnetic drive to isolate the motor from the fluid chamber, it eliminates mechanical seal friction and wear. Ideal for chemical processing or cooling, this project highlights expertise in fluid dynamics and electromechanical integration.",
    image: "Algebratronics-1fd2e7_img_AgACAgQA.jpg",
    featured: false,
    gallery: [
      "Algebratronics-1fd2e7_gallery_AgACAgQA_0bcc.jpg",
      "Algebratronics-1fd2e7_gallery_AgACAgQA_f348.jpg",
      "Algebratronics-1fd2e7_gallery_AgACAgQA_1533.jpg",
      "Algebratronics-1fd2e7_gallery_AgACAgQA_f25e.jpg",
      "Algebratronics-1fd2e7_gallery_AgACAgQA_8610.jpg",
      "Algebratronics-1fd2e7_gallery_AgACAgQA_6818.jpg",
      "Algebratronics-1fd2e7_gallery_AgACAgQA_a8c5.jpg",
    ],
  },
  //5
  {
    id: "Algebratronics-17e9fc",
    title: "DIY CNC Machine",
    category: "CAD/Prototyping",
    description: "This custom-engineered DIY CNC Machine demonstrates a fusion of precision machining and cost-effective design. Built to handle rigid materials with high repeatability, the project features a reinforced gantry system and optimized lead-screw motion control. It highlights my proficiency in mechanical assembly, electronics integration, and GRBL-based software configuration.",
    image: "Algebratronics-17e9fc_img_AgACAgQA.jpg",
    featured: false,
    gallery: [],
  },
  {
    id: "Algebratronics-36669e",
    title: "Flow meter sensor",
    category: "CAD/Prototyping",
    description: "This Rotary Flowmeter Sensor prototype demonstrates precision fluid dynamics and electromechanical integration. Designed for high-accuracy volumetric measurement, the project features a custom-machined internal rotor and integrated Hall-effect sensing. It highlights my proficiency in sensor calibration, fluid-tight assembly, and developing robust data acquisition systems for industrial monitoring applications.",
    image: "Algebratronics-36669e_img_AgACAgQA.jpg",
    featured: false,
    gallery: [
      "Algebratronics-36669e_gallery_AgACAgQA_9d06.jpg",
      "Algebratronics-36669e_gallery_AgACAgQA_55f3.jpg",
      "Algebratronics-36669e_gallery_AgACAgQA_91f2.jpg",
      "Algebratronics-36669e_gallery_AgACAgQA_7ebe.jpg",
    ],
  },
  {
    id: "Algebratronics-aef009",
    title: "electric din rail enclousure",
    category: "CAD/Prototyping",
    description: "This versatile Electric DIN Rail Enclosure is designed for secure, modular component housing in industrial and automation environments. Featuring a high-grade, flame-retardant chassis and precision-molded snap-fit clips, it ensures rapid installation and reliable protection. This project demonstrates my proficiency in industrial design, standard-compliant spacing, and thermal management.",
    image: "Algebratronics-aef009_img_AgACAgQA.jpg",
    featured: false,
    gallery: [
      "Algebratronics-aef009_gallery_AgACAgQA_51f8.jpg",
      "Algebratronics-aef009_gallery_AgACAgQA_d5da.jpg",
      "Algebratronics-aef009_gallery_AgACAgQA_7387.jpg",
    ],
  },
  {
    id: "Algebratronics-7d18ef",
    title: "vandium redox flow battery test kit",
    category: "CAD/Prototyping",
    description: "This Vanadium Redox Flow Battery (VRFB) Test Kit is a modular platform designed for analyzing scalable energy storage performance. Featuring a transparent cell stack for visual flow monitoring and high-conductivity bipolar plates, it allows for precise measurement of electrolyte crossover and efficiency. This project highlights my expertise in electrochemistry, fluid management, and renewable energy prototyping.",
    image: "Algebratronics-7d18ef_img_AgACAgQA.jpg",
    featured: false,
    gallery: [],
  },
  /*  {
    id: "Algebratronics-87cd37",
    title: "jetboat",
    category: "CAD/Prototyping",
    description: "This high-performance HDPE Jet Boat prototype demonstrates precision engineering in marine design. Utilizing High-Density Polyethylene for its exceptional impact resistance and low-friction hull, the vessel is optimized for durability in shallow waters. This project highlights expertise in CNC fabrication, fluid dynamics, and integrating efficient jet-propulsion systems for agile maneuvering.",
    image: "Algebratronics-87cd37_img_AgACAgQA.jpg",
    featured: true,
    gallery: [
      "Algebratronics-87cd37_gallery_AgACAgQA_f9a5.jpg",
      "Algebratronics-87cd37_gallery_AgACAgQA_14ed.jpg",
      "Algebratronics-87cd37_gallery_AgACAgQA_1d0d.jpg",
      "Algebratronics-87cd37_gallery_AgACAgQA_0b33.jpg",
    ],
  },*/
  {
    id: "Algebratronics-bff4ab",
    title: "wire winding machine",
    category: "CAD/Prototyping",
    description: "This automated wire winding machine is engineered for precision coil production and high-speed efficiency. Featuring a programmable tension control system and a dual-axis traverse mechanism, it ensures uniform layering and consistent electromagnetic performance. This prototype highlights my skills in mechatronics, PLC programming, and high-torque motor synchronization.",
    image: "Algebratronics-bff4ab_img_AgACAgQA.jpg",
    featured: false,
    gallery: [
      "Algebratronics-bff4ab_gallery_AgACAgQA_ca1d.jpg",
      "Algebratronics-bff4ab_gallery_AgACAgQA_c453.jpg",
      "Algebratronics-bff4ab_gallery_AgACAgQA_048d.jpg",
      "Algebratronics-bff4ab_gallery_AgACAgQA_b744.jpg",
    ],
  },
  {
    id: "Algebratronics-391660",
    title: "rfid control device",
    category: "CAD/Prototyping",
    description: "This integrated RFID Control Device provides secure, contactless access management for industrial or commercial applications. Engineered for low-latency authentication, it features a ruggedized interface and encrypted data transmission to prevent cloning. This project underscores my capabilities in embedded systems, PCB design, and seamless hardware-software integration.",
    image: "Algebratronics-391660_img_AgACAgQA.jpg",
    featured: false,
    gallery: [
      "Algebratronics-391660_gallery_AgACAgQA_e080.jpg",
      "Algebratronics-391660_gallery_AgACAgQA_4298.jpg",
      "Algebratronics-391660_gallery_AgACAgQA_cdd1.jpg",
      "Algebratronics-391660_gallery_AgACAgQA_74c7.jpg",
    ],
  },
  {
    id: "Algebratronics-9b6e4c",
    title: "fuel cell",
    category: "CAD/Prototyping",
    description: "This high-efficiency Hydrogen Fuel Cell prototype represents a leap in sustainable power generation. Designed for clean energy applications, it utilizes a Proton Exchange Membrane (PEM) to convert chemical energy directly into electricity with zero emissions. This project demonstrates advanced expertise in electrochemistry, thermal regulation, and compact stack integration.",
    image: "Algebratronics-9b6e4c_img_AgACAgQA.jpg",
    featured: false,
    gallery: [
      "Algebratronics-9b6e4c_gallery_AgACAgQA_c397.jpg",
      "Algebratronics-9b6e4c_gallery_AgACAgQA_458c.jpg",
    ],
  },
  {
    id: "Algebratronics-6d90a3",
    title: "smart measuring din device",
    category: "Embedded Systems",
    description: "This Smart Measuring DIN Device delivers real-time energy monitoring and data analytics for modern electrical panels. Featuring integrated Wi-Fi connectivity and high-precision sensors, it tracks voltage, current, and power consumption with industrial accuracy. This project showcases my expertise in IoT integration, precision metering, and modular hardware architecture.",
    image: "Algebratronics-6d90a3_img_AgACAgQA.jpg",
    featured: true,
    gallery: [
      "Algebratronics-6d90a3_gallery_AgACAgQA_265e.jpg",
      "Algebratronics-6d90a3_gallery_AgACAgQA_1fbe.jpg",
      "Algebratronics-6d90a3_gallery_AgACAgQA_d350.jpg",
      "Algebratronics-6d90a3_gallery_AgACAgQA_9203.jpg",
      "Algebratronics-6d90a3_gallery_AgACAgQA_3c49.jpg",
    ],
  },
  {
    id: "Algebratronics-fcde5c",
    title: "power cord model",
    category: "CAD/Prototyping",
    description: "This industrial-grade Power Cord Model is engineered for high-current reliability and long-term durability. Featuring heavy-duty strain relief and a heat-resistant outer jacket, it minimizes voltage drop while ensuring maximum safety under load. This design highlights my proficiency in material selection, ergonomic molding, and international electrical safety standards.",
    image: "Algebratronics-fcde5c_img_AgACAgQA.jpg",
    featured: false,
    gallery: [
      "Algebratronics-fcde5c_gallery_AgACAgQA_52f7.jpg",
      "Algebratronics-fcde5c_gallery_AgACAgQA_1269.jpg",
      "Algebratronics-fcde5c_gallery_AgACAgQA_1d7d.jpg",
      "Algebratronics-fcde5c_gallery_AgACAgQA_c474.jpg",
      "Algebratronics-fcde5c_gallery_AgACAgQA_68d2.jpg",
      "Algebratronics-fcde5c_gallery_AgACAgQA_ed18.jpg",
      "Algebratronics-fcde5c_gallery_AgACAgQA_ff9a.jpg",
    ],
  },
  {
    id: "Algebratronics-f56d5d",
    title: "pedal extention",
    category: "CAD/Prototyping",
    description: "This ergonomic Brake Pedal Extension is engineered to improve vehicle accessibility and driver comfort without compromising safety. Fabricated from high-strength alloys with a non-slip surface, it ensures precise tactile feedback and reliable mechanical leverage. This project demonstrates my proficiency in mechanical design, custom fabrication, and human-factors engineering.",
    image: "Algebratronics-f56d5d_img_AgACAgQA.jpg",
    featured: true,
    gallery: [
      "Algebratronics-f56d5d_gallery_AgACAgQA_163e.jpg",
      "Algebratronics-f56d5d_gallery_AgACAgQA_28bd.jpg",
    ],
  },
  {
    id: "Algebratronics-f31bd7",
    title: "pressure equilizer",
    category: "CAD/Prototyping",
    description: "This precision Pressure Equalizer is engineered to maintain internal atmospheric stability in sealed electronic or mechanical housings. Utilizing a high-flow hydrophobic membrane, it prevents vacuum buildup and moisture ingress during rapid temperature fluctuations. This project highlights my expertise in fluid dynamics, environmental sealing, and protective component integration.",
    image: "Algebratronics-f31bd7_img_AgACAgQA.jpg",
    featured: false,
    gallery: [
      "Algebratronics-f31bd7_gallery_AgACAgQA_3c9e.jpg",
      "Algebratronics-f31bd7_gallery_AgACAgQA_65c5.jpg",
      "Algebratronics-f31bd7_gallery_AgACAgQA_495f.jpg",
      "Algebratronics-f31bd7_gallery_AgACAgQA_bb0c.jpg",
    ],
  },
  {
    id: "Algebratronics-e0b0d6",
    title: "cpu fan",
    category: "CAD/Prototyping",
    description: "design and model cpu impeller  based on industrial specs",
    image: "Algebratronics-e0b0d6_img_AgACAgQA.jpg",
    featured: false,
    gallery: [],
  },
  {
    id: "Algebratronics-5b7919",
    title: "Mixing & Blending Station",
    category: "Engineering Solutions",
    description: "At the heart of the production process, upstream of the pasteurization and aging lines, our engineering team designed and implemented a high-performance Mixing & Blending Station. This station is the critical first step, engineered to homogenize raw ingredients—liquid and powder—into a consistent, high-quality base mix ready for final processing.",
    image: "Algebratronics-5b7919_img_AgACAgQA.jpg",
    featured: false,
    gallery: [
      "Algebratronics-5b7919_gallery_AgACAgQA_6a2e.jpg",
    ],
  },
  
  {
    id: "Algebratronics-ee4c20",
    title: "Integrated Sanitary Pasteurization Solution",
    category: "Engineering Solutions",
    description: "To serve the large-scale Aging and Feeding Line detailed in the diagram (image_0.png), our engineering team designed and implemented a high-capacity, integrated Sanitary Pasteurization System. This system is critical for eliminating pathogenic microorganisms and stabilizing the product before it enters the extensive tank farm for conditioning.",
    image: "Algebratronics-ee4c20_img_AgACAgQA.jpg",
    featured: false,
    gallery: [],
  },

  {
    id: "Algebratronics-5ec257",
    title: "Piping (Chocolate Line)",
    category: "Industrial Automation",
    description: "Designed and delivered a automated stainless steel chocolate production line, including pump selection and hydraulic sizing of piping diameters. Developed an integrated electrical control system enabling multiple ice cream flavors to be dispensed through a single pipeline. Maintained fluid temperature using a hot water double-jacket. Modeled the system in Revit.",
    image: "Algebratronics-5ec257_img_AgACAgQA.jpg",
    featured: false,
    gallery: [],
  },
  {
    id: "Algebratronics-270569",
    title: "MEP Design using Revit – Administrative Facility",
    category: "MEP",
    description: "Designed the complete MEP systems for an administrative building within an industrial facility, including fire protection, plumbing, and VRF HVAC systems. Ensured full compliance with applicable codes and standards. Selected equipment and sprinkler systems based on building classification, and developed the full design using Revit for accurate 3D coordination.",
    image: "Algebratronics-270569_img_AgACAgQA.jpg",
    featured: false,
    gallery: [],
  },
  {
    id: "Algebratronics-4d5c50",
    title: "MEP Systems Design for Healthcare Facility",
    category: "MEP",
    description: "Designed complete MEP systems for a hospital facility, including fire protection, plumbing, and chilled water HVAC systems utilizing AHUs. Ensured compliance with healthcare codes and standards. Selected equipment and systems based on medical requirements, and developed a coordinated 3D model using Revit for accurate design and integration.",
    image: "Algebratronics-4d5c50_img_AgACAgQA.jpg",
    featured: false,
    gallery: [
      "Algebratronics-4d5c50_gallery_AgACAgQA_bb94.jpg",
      "Algebratronics-4d5c50_gallery_AgACAgQA_6312.jpg",
      "Algebratronics-4d5c50_gallery_AgACAgQA_fb5a.jpg",
      "Algebratronics-4d5c50_gallery_AgACAgQA_9395.jpg",
      "Algebratronics-4d5c50_gallery_AgACAgQA_ce8b.jpg",
    ],
  },
  {
    id: "Algebratronics-3accd2",
    title: "Ice Cream Gomaa (Friday)  Warehouse",
    category: "Construction Management",
    description: "Project Showcase: Integrated Industrial Cold Storage & Logistics Hub\nClient: Gomaa for Manufacturing Ice Cream & Frozen Products\nProject Location: Al-Roubiki Industrial Zone, 10th of Ramadan City, Egypt\nTotal Footprint: 10,000 Square Meters\n\nProject Overview\nOur team successfully spearheaded the engineering and site management for a massive logistics and storage complex designed to support the rapid expansion of the \"Gomaa\" and \"Friday\" distribution brands. This project represents a benchmark in thermal engineering and industrial construction within one of Egypt’s most strategic industrial hubs.\n\nCore Engineering Components:\nSub-Zero Cold Storage Facilities (-25°C):\nThe heart of the project features high-capacity cold rooms engineered to maintain a constant temperature of -25°C. We implemented advanced thermal insulation solutions and specialized floor slab designs to withstand extreme thermal stresses while preventing frost heave, ensuring the integrity of the ice cream supply chain.\n\nHeavy-Duty Dry Warehousing:\nA vast 10,000 sqm area dedicated to dry storage, designed with optimized structural spans to maximize racking efficiency. The facility incorporates high-tolerance industrial flooring and integrated fire suppression systems tailored for large-scale industrial operations.\n\n\"Friday\" Distribution Administrative Headquarters:\nBeyond the industrial shell, we delivered a modern administrative building dedicated to the \"Friday\" distribution company. This facility serves as the nerve center for logistics, featuring integrated MEP (Mechanical, Electrical, and Plumbing) systems, smart office automation, and a design that reflects the brand's dynamic market presence.\n\nIntegrated Infrastructure & Site Management:\nFrom the initial site leveling to the final MEP commissioning, we managed the multidisciplinary coordination between civil, electrical, and refrigeration teams. The project was executed using BIM and Revit to ensure zero-clash installation between massive cooling ducts and structural elements.\n\nKey Engineering Deliverables:\nThermal Load Calculations & HVAC Design\n\nIndustrial Structural Design (Steel & Concrete)\n\nAdvanced MEP Integration\n\nSite Management & Logistics Planning\n\nImplementation of International Food Safety Standards (Hygienic Storage)",
    image: "Algebratronics-3accd2_gallery_AgACAgQA_18d9.jpg",
    featured: true,
    gallery: [
      "Algebratronics-3accd2_gallery_AgACAgQA_1b28.jpg",
      "Algebratronics-3accd2_gallery_AgACAgQA_18d9.jpg",
      "Algebratronics-3accd2_gallery_AgACAgQA_1c6c.jpg",
      "Algebratronics-3accd2_gallery_AgACAgQA_dd47.jpg",
      "Algebratronics-3accd2_gallery_AgACAgQA_1c87.jpg",
      "Algebratronics-3accd2_gallery_AgACAgQA_a7ad.jpg",
      "Algebratronics-3accd2_gallery_AgACAgQA_eb2e.jpg",
      "Algebratronics-3accd2_gallery_AgACAgQA_cace.jpg",
      "Algebratronics-3accd2_gallery_AgACAgQA_02fa.jpg",
      "Algebratronics-3accd2_gallery_AgACAgQA_88ef.jpg",
      "Algebratronics-3accd2_gallery_AgACAgQA_b0a6.jpg",
      "Algebratronics-3accd2_gallery_AgACAgQA_4e39.jpg",
      "Algebratronics-3accd2_gallery_AgACAgQA_d32b.jpg",
      "Algebratronics-3accd2_gallery_AgACAgQA_04cd.jpg",
    
    ],
  },
    {
     id: "workshop",
     title: "Workshop Build",
     category: "CAD/Prototyping",
     description: "Designed and built our own engineering workshop from scratch , equiped with 3d printers,cnc,laser machines,and so many hand held or table fixed tools for welding or wood working or electronics development.",
     image: "/PXL_20241012_132444861.jpg",
     featured: true,
     gallery: [],
   },
     {
     id: "solar-installation",
     title: "Solar Energy System",
     category: "Engineering Solutions",
     description:
       "Design and implementation of a 500kW rooftop solar installation with grid-tie inverter system and monitoring dashboard.",
     image: "/renewable-energy-solar-engineering.jpg",
     featured: true,
     gallery: [],
   },

  {
     id: "custom-pcb-power",
     title: "Custom PCB Design",
     category: "PCB Design",
     description:
       "High-efficiency power management PCB with custom voltage regulation and protection circuits for industrial applications.",
     image: "/custom-pcb-circuit-board-with-power-management-com.jpg",
     featured: false,
     gallery: [
       "/pcb-circuit-board-design-and-electronic-components.jpg",
       "/engineering-cad-design-and-pcb-boards-on-desk.jpg",
       "/sensor-interface-pcb-board-with-multiple-connector.jpg",
     ],
   },
   {
     id: "fusion-prototype",
     title: "Fusion 360 Prototyping",
     category: "CAD/Prototyping",
     description:
       "3D printed mechanical assembly for a new product concept, designed in Fusion 360 with precision tolerances.",
     image: "/3d-printed-mechanical-assembly-prototype-parts.jpg",
     featured: false,
     gallery: [
       "/3d-cad-design-software-with-mechanical-parts-on-sc.jpg",
       "/high-quality-engineering-prototype-and-3d-printed-.jpg",
       "/product-enclosure-cad-design-3d-model.jpg",
       "/engineering-projects-pcb-boards-and-3d-printed-pro.jpg",
     ],
   },
   {
     id: "iot-smart-home",
     title: "IoT Smart Home Automation",
     category: "Embedded Systems",
     description: "Complete IoT smart home automation system using Arduino and ESP32 with mobile app integration.",
     image: "/iot-smart-home-device-with-esp32-arduino-sensors.jpg",
     featured: false,
     gallery: [
       "/motor-controller-pcb-embedded-system.jpg",
       "/engineering-testing-lab-with-oscilloscope-and-elec.jpg",
     ],
   },
   {
     id: "sensor-interface",
     title: "Sensor Interface Board",
     category: "PCB Design",
     description: "Multi-channel sensor interface PCB for industrial monitoring with data logging capabilities.",
     image: "/sensor-interface-pcb-board-with-multiple-connector.jpg",
     featured: false,
     gallery: [
       "/pcb-circuit-board-design-and-electronic-components.jpg",
     ],
   },
   {
     id: "enclosure-design",
     title: "Product Enclosure Design",
     category: "CAD/Prototyping",
     description:
       "Custom enclosure design for electronic products with consideration for heat dissipation and assembly.",
     image: "/product-enclosure-cad-design-3d-model.jpg",
     featured: false,
     gallery: [
       "/3d-cad-design-software-with-mechanical-parts-on-sc.jpg",
       "/engineering-simulation-software-stress-analysis.jpg",
     ],
   },
   {
     id: "motor-controller",
     title: "Motor Controller System",
     category: "Embedded Systems",
     description: "Precision motor controller with PWM control, position feedback, and communication interfaces.",
     image: "/motor-controller-pcb-embedded-system.jpg",
     featured: false,
     gallery: [
       "/engineering-cad-design-and-pcb-boards-on-desk.jpg",
     ],
   },
   {
     id: "workshop",
     title: "Workshop Build",
     category: "CAD/Prototyping",
     description: "Designed and built our own engineering workshop from scratch.",
     image: "/PXL_20241012_132444861.jpg",
     featured: false,
     gallery: [],
   },
 
   // --- Construction Management ---
   {
     id: "commercial-building",
     title: "Commercial Office Complex",
     category: "Construction Management",
     description:
       "Full project management for a 12-story commercial building including scheduling, cost control, and quality assurance.",
     image: "/construction-management-site-engineer.jpg",
     featured: false,
     gallery: [],
   },
 
   // --- MEP ---
   {
     id: "hvac-hospital",
     title: "Hospital HVAC System Design",
     category: "MEP",
     description:
       "Complete mechanical, electrical, and plumbing design for a 200-bed hospital with specialized clean room ventilation.",
     image: "/mep-mechanical-electrical-plumbing-systems.jpg",
     featured: true,
     gallery: [],
   },
 
   // --- Industrial Automation ---
   {
     id: "plc-production-line",
     title: "Automated Production Line",
     category: "Industrial Automation",
     description:
       "PLC-controlled automated production line with SCADA monitoring, robotic pick-and-place, and quality inspection systems.",
     image: "/industrial-automation-plc-robotics.jpg",
     featured: false,
     gallery: [
       "/scada-control-room-monitoring.jpg",
     ],
   },
   {
     id: "scada-monitoring",
     title: "SCADA Control System",
     category: "Industrial Automation",
     description:
       "Real-time SCADA monitoring and control system for a water treatment plant with remote access and alerts.",
     image: "/scada-control-room-monitoring.jpg",
     featured: false,
     gallery: [],
   },
 
   // --- Engineering Solutions ---

   {
     id: "rd-consultation",
     title: "R&D Consultation Project",
     category: "Engineering Solutions",
     description:
       "End-to-end engineering consultation for a startup, from feasibility study through product development to manufacturing.",
     image: "/engineering-solutions-consultation.jpg",
     featured: false,
     gallery: [],
   },

  // ============================================
  // ADD MORE PROJECTS BELOW
  // Copy the template and fill in the details:
  // ============================================
  // {
  //   id: "unique-project-id",
  //   title: "Project Title",
  //   category: "PCB Design", // or "CAD/Prototyping", "Embedded Systems", "Construction Management", "MEP", "Industrial Automation", "Engineering Solutions"
  //   description: "Brief description of the project and what was achieved.",
  //   image: "/category-folder/main-image.jpg", // Main image path
  //   featured: false, // Set to true to show on homepage
  //   gallery: [
  //     "/category-folder/project-id/gallery-image-1.jpg",
  //     "/category-folder/project-id/gallery-image-2.jpg",
  //   ],
  // },
]

// Image paths may be written with or without a leading "/" (e.g. "my-photo.jpg" or "/my-photo.jpg").
// Pages live in folders (/projects/), so make every local path start from the site root.
const fromSiteRoot = (path: string) => (path && !path.startsWith("/") && !/^https?:\/\//.test(path) ? `/${path}` : path)
for (const project of projects) {
  project.image = fromSiteRoot(project.image)
  if (project.gallery) project.gallery = project.gallery.map(fromSiteRoot)
}

// All available categories for filtering
export const projectCategories: ProjectCategory[] = [
  "PCB Design",
  "CAD/Prototyping",
  "Embedded Systems",
  "Construction Management",
  "MEP",
  "Industrial Automation",
  "Engineering Solutions",
]

// Get featured projects for homepage
export const getFeaturedProjects = () => projects.filter((p) => p.featured)

// Get projects by category
export const getProjectsByCategory = (category: ProjectCategory) =>
  projects.filter((p) => p.category === category)

// Get a single project by ID
export const getProjectById = (id: string) => projects.find((p) => p.id === id)

// Get all project IDs (for static params)
export const getAllProjectIds = () => projects.map((p) => p.id)
