// ============================================
// BLOG POSTS DATA
// Edit this file to add/modify blog posts
// ============================================

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  content: string // HTML content
  date: string // YYYY-MM-DD
  author: string
  image: string // Path to image in /public folder
  tags: string[]
  category: "R&D" | "Construction" | "MEP" | "Automation" | "Industry Insights" | "Company News"
}

// Add or modify blog posts here
export const blogPosts: BlogPost[] = [
  {
    slug: "custom-pcb-design-best-practices",
    title: "Custom PCB Design: Best Practices for Reliable Electronics",
    excerpt: "Learn the key principles we follow at Algebratronics when designing custom PCBs for industrial and consumer applications.",
    content: `
      <h2>Why PCB Design Matters</h2>
      <p>A well-designed PCB is the backbone of any electronic product. At Algebratronics, we follow strict design rules that ensure reliability, manufacturability, and cost-effectiveness.</p>
      <h2>Our Design Process</h2>
      <p>Every project starts with a thorough requirements analysis. We define the electrical specifications, component selection, and mechanical constraints before placing a single trace.</p>
      <h3>1. Schematic Capture</h3>
      <p>We use industry-standard EDA tools to create detailed schematics with proper annotation, net labelling, and design-rule checks.</p>
      <h3>2. Component Selection</h3>
      <p>We balance performance, availability, and cost. For industrial projects, we prioritize extended-temperature components and automotive-grade parts when needed.</p>
      <h3>3. Layout & Routing</h3>
      <p>Signal integrity, thermal management, and EMC are top priorities. We follow IPC standards for trace widths, spacing, and via structures.</p>
      <h3>4. Design for Manufacturing</h3>
      <p>Every board we design is DFM-checked to minimize production issues. We generate complete fabrication and assembly packages for seamless handoff.</p>
      <h2>Key Takeaways</h2>
      <ul>
        <li>Start with clear requirements and do not skip the schematic review.</li>
        <li>Use proper grounding and power distribution techniques.</li>
        <li>Always run DRC and DFM checks before sending to fabrication.</li>
        <li>Document everything -- future you will thank present you.</li>
      </ul>
    `,
    date: "2025-12-15",
    author: "Algebratronics Team",
    image: "/pcb-circuit-board-design-and-electronic-components.jpg",
    tags: ["PCB Design", "Electronics", "Embedded Systems", "Best Practices"],
    category: "R&D",
  },
  {
    slug: "fusion-360-vs-solidworks",
    title: "Fusion 360 vs SolidWorks: Choosing the Right CAD Tool",
    excerpt: "A practical comparison of two leading CAD platforms from an engineering team that uses both daily.",
    content: `
      <h2>The CAD Landscape in 2025</h2>
      <p>Both Fusion 360 and SolidWorks are powerful tools, but they serve different workflows. Here is how we decide which to use at Algebratronics.</p>
      <h2>Fusion 360 Strengths</h2>
      <ul>
        <li>Cloud-based collaboration -- perfect for distributed teams</li>
        <li>Integrated CAM for direct-to-CNC workflows</li>
        <li>Lower licensing cost, ideal for startups</li>
        <li>Generative design capabilities</li>
      </ul>
      <h2>SolidWorks Strengths</h2>
      <ul>
        <li>Industry standard for mechanical engineering</li>
        <li>Deeper simulation and FEA capabilities</li>
        <li>Massive ecosystem of plugins and libraries</li>
        <li>Better for large-assembly management</li>
      </ul>
      <h2>Our Recommendation</h2>
      <p>For rapid prototyping and product development, we lean toward Fusion 360. For complex mechanical assemblies and detailed simulation, SolidWorks is hard to beat. Many of our projects use both.</p>
    `,
    date: "2025-11-28",
    author: "Ahmed Ali",
    image: "/3d-cad-design-software-with-mechanical-parts-on-sc.jpg",
    tags: ["CAD", "Fusion 360", "SolidWorks", "Product Design"],
    category: "R&D",
  },
  {
    slug: "construction-management-digital-tools",
    title: "How Digital Tools Are Transforming Construction Management",
    excerpt: "BIM, drone surveys, and real-time dashboards are changing how we manage construction projects in Egypt.",
    content: `
      <h2>The Digital Construction Site</h2>
      <p>Construction management is no longer just about Gantt charts and site visits. At Algebratronics, we combine traditional project management expertise with cutting-edge digital tools.</p>
      <h2>BIM Integration</h2>
      <p>Building Information Modeling (BIM) allows us to detect clashes between structural, MEP, and architectural elements before a single brick is laid. This saves weeks of rework and hundreds of thousands in change orders.</p>
      <h2>Drone Surveys & Progress Monitoring</h2>
      <p>We use drone-captured orthomosaic imagery to track site progress, verify earthwork quantities, and create 3D as-built models.</p>
      <h2>Real-Time Dashboards</h2>
      <p>Our project dashboards give stakeholders instant visibility into schedules, costs, RFIs, and quality metrics -- accessible from any device, anywhere.</p>
      <h2>The Bottom Line</h2>
      <p>Digital tools do not replace experienced engineers -- they amplify them. The result is fewer surprises, tighter schedules, and better-built projects.</p>
    `,
    date: "2025-11-10",
    author: "Ahmed Ali",
    image: "/construction-management-site-engineer.jpg",
    tags: ["Construction Management", "BIM", "Digital Transformation", "Project Management"],
    category: "Construction",
  },
  {
    slug: "mep-design-modern-buildings",
    title: "MEP Design: The Hidden Backbone of Every Modern Building",
    excerpt: "How mechanical, electrical, and plumbing systems define the comfort, safety, and efficiency of buildings.",
    content: `
      <h2>What Is MEP?</h2>
      <p>MEP stands for Mechanical, Electrical, and Plumbing -- the three core building systems that determine indoor comfort, safety, and energy efficiency. At Algebratronics, MEP design is one of our core competencies.</p>
      <h2>Mechanical Systems</h2>
      <p>HVAC design requires careful load calculations, ductwork sizing, and equipment selection. We design systems that balance comfort with energy efficiency, using variable-speed drives and heat recovery.</p>
      <h2>Electrical Systems</h2>
      <p>From transformer sizing to lighting design, our electrical engineers ensure reliable power distribution, proper grounding, and code-compliant installations.</p>
      <h2>Plumbing & Fire Protection</h2>
      <p>Clean water supply, drainage, and fire suppression systems are critical life-safety components. We design to local codes and international standards.</p>
      <h2>Why Integrated MEP Matters</h2>
      <p>When MEP is designed in isolation, clashes and inefficiencies are inevitable. Our BIM-integrated approach ensures all three disciplines work together seamlessly.</p>
    `,
    date: "2025-10-22",
    author: "Algebratronics Team",
    image: "/mep-mechanical-electrical-plumbing-systems.jpg",
    tags: ["MEP", "HVAC", "Electrical Engineering", "Building Systems"],
    category: "MEP",
  },
  {
    slug: "industrial-automation-industry-4",
    title: "Industrial Automation: Your Factory's Path to Industry 4.0",
    excerpt: "PLC programming, SCADA systems, and smart manufacturing -- how we help Egyptian factories modernize.",
    content: `
      <h2>What Is Industry 4.0?</h2>
      <p>Industry 4.0 is the convergence of automation, data exchange, and smart manufacturing. It is not just for multinational factories -- Egyptian SMEs can benefit enormously from even partial implementations.</p>
      <h2>Where We Start</h2>
      <p>Most automation projects begin with identifying bottlenecks: manual processes that are slow, error-prone, or dangerous. We conduct a thorough assessment before recommending solutions.</p>
      <h2>PLC Programming</h2>
      <p>Programmable Logic Controllers are the workhorses of industrial automation. We program Siemens, Allen-Bradley, and Schneider PLCs for applications ranging from conveyor control to batch processing.</p>
      <h2>SCADA & Monitoring</h2>
      <p>Our SCADA implementations provide real-time visibility into your operations. Operators see live data, receive alarms, and can control processes remotely.</p>
      <h2>ROI of Automation</h2>
      <p>Most of our automation projects pay for themselves within 12-18 months through reduced labor costs, fewer errors, and increased throughput.</p>
    `,
    date: "2025-10-05",
    author: "Ahmed Ali",
    image: "/industrial-automation-plc-robotics.jpg",
    tags: ["Industrial Automation", "PLC", "SCADA", "Industry 4.0", "Smart Factory"],
    category: "Automation",
  },
  {
    slug: "iot-prototyping-esp32-guide",
    title: "IoT Prototyping with ESP32: A Practical Guide",
    excerpt: "How we use ESP32 microcontrollers at Algebratronics for rapid IoT prototyping and connected-device development.",
    content: `
      <h2>Why ESP32?</h2>
      <p>The ESP32 is our go-to microcontroller for IoT prototyping. With built-in WiFi and Bluetooth, dual-core processing, and a rich peripheral set, it covers 90% of IoT use cases at a fraction of the cost of alternatives.</p>
      <h2>Our Prototyping Stack</h2>
      <ul>
        <li>Hardware: ESP32-WROOM or ESP32-S3 modules</li>
        <li>Firmware: PlatformIO with Arduino or ESP-IDF framework</li>
        <li>Communication: MQTT for cloud, BLE for local</li>
        <li>Cloud: AWS IoT Core or custom MQTT brokers</li>
      </ul>
      <h2>From Prototype to Production</h2>
      <p>Once the prototype is validated, we design a custom PCB around the ESP32 module, optimize power consumption, and prepare for manufacturing. The transition from breadboard to product is where our expertise shines.</p>
      <h2>Real Example</h2>
      <p>We recently built a smart environmental monitoring system for a factory that tracks temperature, humidity, air quality, and noise levels in real-time, with automated alerts and a web dashboard.</p>
    `,
    date: "2025-09-18",
    author: "Algebratronics Team",
    image: "/iot-smart-home-device-with-esp32-arduino-sensors.jpg",
    tags: ["IoT", "ESP32", "Embedded Systems", "Prototyping", "Arduino"],
    category: "R&D",
  },

  // ============================================
  // ADD MORE BLOG POSTS BELOW
  // Copy the template and fill in the details:
  // ============================================
  // {
  //   slug: "url-friendly-slug",
  //   title: "Blog Post Title",
  //   excerpt: "A short summary shown on the blog listing page.",
  //   content: `<h2>Section</h2><p>Content here...</p>`,
  //   date: "2025-01-01",
  //   author: "Author Name",
  //   image: "/blog-image.jpg",
  //   tags: ["Tag1", "Tag2"],
  //   category: "R&D", // or "Construction", "MEP", "Automation", "Industry Insights", "Company News"
  // },
]

// Blog categories for filtering
export const blogCategories = ["R&D", "Construction", "MEP", "Automation", "Industry Insights", "Company News"] as const

// Get posts by category
export const getPostsByCategory = (category: BlogPost["category"]) =>
  blogPosts.filter((p) => p.category === category)

// Get recent posts
export const getRecentPosts = (count = 3) =>
  [...blogPosts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, count)

// Get post by slug
export const getPostBySlug = (slug: string) =>
  blogPosts.find((p) => p.slug === slug)
