import campusImage from "@/assets/campus-exterior.jpg";
import classroomImage from "@/assets/classroom.jpg";
import heroImage from "@/assets/hero-students.jpg";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Award,
  BarChart,
  BookOpen,
  Building2,
  Calendar,
  Clock,
  Code,
  Coffee,
  Database,
  FileCode,
  Globe,
  GraduationCap,
  Heart,
  Laptop,
  Library,
  Lightbulb,
  MapPin,
  MessageSquare,
  Microscope,
  Rocket,
  Shield,
  Target,
  Terminal,
  Trophy,
  Users,
} from "lucide-react";
const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <GraduationCap className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm font-semibold leading-none text-primary">
                  Kathmandu University
                </p>
                <p className="text-xs text-muted-foreground">
                  School of Management
                </p>
              </div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a
              href="#about"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              About
            </a>
            <a
              href="#life"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Student Life
            </a>
            <a
              href="#support"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Support
            </a>
            <a
              href="#contact"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary to-primary-light py-24 md:py-32">
        <div className="absolute inset-0 opacity-10">
          <img
            src={heroImage}
            alt="KU SOM BBIS students collaborating in lab"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="container relative mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <Badge
              className="mb-4 bg-accent text-accent-foreground"
              variant="secondary"
            >
              BBIS Student Life
            </Badge>
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-primary-foreground md:text-5xl lg:text-6xl">
              Life as a BBIS Student at Kathmandu University School of
              Management
            </h1>
            <p className="mb-8 text-lg text-primary-foreground/90 md:text-xl">
              Experience a collaborative, tech-driven, and future-ready learning
              environment.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                Explore Programs
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary-foreground/20 text-primary-foreground bg-primary-light"
              >
                Virtual Tour
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: What Makes BBIS Unique */}
      <section id="about" className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl mb-4">
              What Makes BBIS Student Life Unique
            </h2>
            <p className="text-lg text-muted-foreground">
              Discover why BBIS at KUSOM offers an unparalleled learning
              experience that prepares you for the digital future.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: <Code className="h-8 w-8" />,
                title: "Tech-Driven Culture",
                description:
                  "Immerse yourself in a cutting-edge technological environment with access to the latest tools and platforms.",
              },
              {
                icon: <Building2 className="h-8 w-8" />,
                title: "Modern Learning Spaces",
                description:
                  "Study in state-of-the-art facilities equipped with smart classrooms and collaborative work areas.",
              },
              {
                icon: <Users className="h-8 w-8" />,
                title: "Collaborative Projects",
                description:
                  "Work on real-world group projects that develop teamwork skills and industry experience.",
              },
              {
                icon: <Heart className="h-8 w-8" />,
                title: "Faculty Mentorship",
                description:
                  "Benefit from personalized guidance and support from experienced faculty members.",
              },
              {
                icon: <MapPin className="h-8 w-8" />,
                title: "KU Dhulikhel Campus",
                description:
                  "Experience a vibrant university ecosystem in a peaceful, inspiring natural setting.",
              },
              {
                icon: <Laptop className="h-8 w-8" />,
                title: "Digital Platforms",
                description:
                  "Access comprehensive online learning management systems and academic resources.",
              },
            ].map((item, index) => (
              <Card
                key={index}
                className="group transition-all duration-300 hover:shadow-lg border-border bg-card"
              >
                <CardHeader>
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    {item.icon}
                  </div>
                  <CardTitle className="text-xl">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {item.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: A Day in the Life */}
      <section id="life" className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl mb-4">
              A Day in the Life of a BBIS Student
            </h2>
            <p className="text-lg text-muted-foreground">
              Follow a typical day and see how we balance academics,
              collaboration, and personal growth.
            </p>
          </div>

          <div className="mx-auto max-w-4xl">
            <div className="space-y-8">
              {[
                {
                  time: "7:00 AM - Morning",
                  icon: <Coffee className="h-6 w-6" />,
                  title: "Start Your Day",
                  description:
                    "Arrive at campus and prepare for morning classes.",
                },
                {
                  time: "9:00 AM - Labs & Classes",
                  icon: <BookOpen className="h-6 w-6" />,
                  title: "Interactive Learning",
                  description:
                    "Engage in hands-on lab sessions, lectures, and practical demonstrations.",
                },
                {
                  time: "11:00 AM - Group Works",
                  icon: <Users className="h-6 w-6" />,
                  title: "Collaborative Sessions",
                  description:
                    "Team up with peers for project work and study groups.",
                },
                {
                  time: "1:00 PM - Clubs & Activities",
                  icon: <Rocket className="h-6 w-6" />,
                  title: "Extracurricular Engagement",
                  description:
                    "Join tech clubs, participate in workshops, or attend seminars.",
                },
                {
                  time: "4:00 PM - Events",
                  icon: <Trophy className="h-6 w-6" />,
                  title: "Campus Events",
                  description:
                    "Attend hackathons, competitions, or guest speaker sessions.",
                },
                {
                  time: "6:00 PM - Personal Time",
                  icon: <Heart className="h-6 w-6" />,
                  title: "Relax & Recharge",
                  description:
                    "Use library resources, hit the gym, or socialize with friends.",
                },
              ].map((item, index) => (
                <div key={index} className="flex gap-6 items-start">
                  <div className="flex-shrink-0">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                      {item.icon}
                    </div>
                  </div>
                  <div className="flex-1 pt-1">
                    <Badge variant="outline" className="mb-2">
                      {item.time}
                    </Badge>
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Digital Tools */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl mb-4">
              Digital Tools Students Use
            </h2>
            <p className="text-lg text-muted-foreground">
              Master industry-standard tools and platforms that power modern
              business intelligence systems.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4 max-w-5xl mx-auto">
            {[
              {
                icon: <BookOpen className="h-5 w-5" />,
                name: "LMS (Moodle)",
              },
              {
                icon: <Code className="h-5 w-5" />,
                name: "Python & R",
              },
              {
                icon: <Database className="h-5 w-5" />,
                name: "SQL Tools",
              },
              {
                icon: <Terminal className="h-5 w-5" />,
                name: "VS Code",
              },
              {
                icon: <FileCode className="h-5 w-5" />,
                name: "GitHub",
              },
              {
                icon: <Laptop className="h-5 w-5" />,
                name: "Jupyter Notebook",
              },
              {
                icon: <BarChart className="h-5 w-5" />,
                name: "Tableau",
              },
              {
                icon: <Globe className="h-5 w-5" />,
                name: "KU Digital Library",
              },
            ].map((tool, index) => (
              <Card
                key={index}
                className="group transition-all duration-300 hover:shadow-md hover:border-primary"
              >
                <CardContent className="flex items-center gap-3 p-4">
                  <div className="text-primary group-hover:text-primary-light transition-colors">
                    {tool.icon}
                  </div>
                  <span className="font-medium text-sm">{tool.name}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Academic Support */}
      <section id="support" className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl mb-4">
              Academic Support & Learning Culture
            </h2>
            <p className="text-lg text-muted-foreground">
              A comprehensive support system designed to help every student
              succeed and thrive.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-12">
            {[
              {
                icon: <Award className="h-8 w-8" />,
                title: "Faculty Mentorship",
                description:
                  "One-on-one guidance from experienced professors dedicated to your success.",
              },
              {
                icon: <Users className="h-8 w-8" />,
                title: "Peer Learning Groups",
                description:
                  "Collaborative study sessions with classmates who share your academic goals.",
              },
              {
                icon: <Target className="h-8 w-8" />,
                title: "TA/Tutorial Support",
                description:
                  "Additional assistance from teaching assistants for complex topics.",
              },
              {
                icon: <Code className="h-8 w-8" />,
                title: "Coding Practice Circles",
                description:
                  "Regular coding sessions to strengthen programming skills together.",
              },
              {
                icon: <BookOpen className="h-8 w-8" />,
                title: "Group Study Rooms",
                description:
                  "Dedicated spaces for collaborative learning and project work.",
              },
              {
                icon: <Lightbulb className="h-8 w-8" />,
                title: "Workshop Series",
                description:
                  "Regular workshops on emerging technologies and industry trends.",
              },
            ].map((item, index) => (
              <Card key={index} className="border-border">
                <CardHeader>
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    {item.icon}
                  </div>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mx-auto max-w-4xl">
            <h3 className="text-2xl font-bold text-foreground mb-6">
              Sample Student Projects
            </h3>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  title: "E-Commerce Analytics Dashboard",
                  description:
                    "Built a real-time analytics platform for tracking customer behavior and sales trends.",
                  tech: "Python, SQL, Tableau",
                },
                {
                  title: "Supply Chain Optimization",
                  description:
                    "Developed a predictive model to optimize inventory management for retail chains.",
                  tech: "R, Machine Learning, Power BI",
                },
                {
                  title: "Social Media Sentiment Analysis",
                  description:
                    "Created an AI-powered tool to analyze brand sentiment across social platforms.",
                  tech: "Python, NLP, MongoDB",
                },
              ].map((project, index) => (
                <Card key={index} className="bg-card">
                  <CardHeader>
                    <CardTitle className="text-lg">{project.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-3">
                      {project.description}
                    </p>
                    <Badge variant="secondary" className="text-xs">
                      {project.tech}
                    </Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Clubs & Activities */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl mb-4">
              Clubs, Communities & Activities
            </h2>
            <p className="text-lg text-muted-foreground">
              Join vibrant communities and engage in activities that extend
              learning beyond the classroom.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: <Code className="h-10 w-10" />,
                title: "MIS/IT Club",
                description:
                  "Connect with tech enthusiasts, participate in coding competitions, and build innovative projects.",
                color: "bg-primary/10 text-primary",
              },
              {
                icon: <Rocket className="h-10 w-10" />,
                title: "Entrepreneurship Club",
                description:
                  "Develop business ideas, pitch to investors, and learn from successful entrepreneurs.",
                color: "bg-accent/10 text-accent",
              },
              {
                icon: <Calendar className="h-10 w-10" />,
                title: "KUSOM Events",
                description:
                  "Attend conferences, seminars, and networking events with industry leaders.",
                color: "bg-primary-light/10 text-primary-light",
              },
              {
                icon: <Trophy className="h-10 w-10" />,
                title: "Hackathons",
                description:
                  "Compete in 24-hour coding challenges and showcase your problem-solving skills.",
                color: "bg-accent/10 text-accent",
              },
              {
                icon: <Microscope className="h-10 w-10" />,
                title: "Tech Workshops",
                description:
                  "Learn cutting-edge technologies through hands-on workshops and masterclasses.",
                color: "bg-primary/10 text-primary",
              },
              {
                icon: <MessageSquare className="h-10 w-10" />,
                title: "Debate & Arts",
                description:
                  "Develop communication skills through debate competitions, drama, and creative arts.",
                color: "bg-primary-light/10 text-primary-light",
              },
            ].map((club, index) => (
              <Card
                key={index}
                className="group transition-all duration-300 hover:shadow-xl border-border"
              >
                <CardHeader>
                  <div
                    className={`mb-4 inline-flex h-16 w-16 items-center justify-center rounded-xl ${club.color}`}
                  >
                    {club.icon}
                  </div>
                  <CardTitle className="text-xl">{club.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{club.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Multimedia & Campus Highlights */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl mb-4">
              Campus Life Highlights
            </h2>
            <p className="text-lg text-muted-foreground">
              Experience the vibrant atmosphere of our campus through images and
              student stories.
            </p>
          </div>

          {/* Photo Gallery */}
          <div className="grid gap-4 md:grid-cols-3 mb-12">
            <div className="relative overflow-hidden rounded-lg aspect-video">
              <img
                alt="Kathmandu University campus exterior"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-110"
                src="/lovable-uploads/ff038981-1f6a-4a09-bc58-8fb78bcada66.jpg"
              />
            </div>
            <div className="relative overflow-hidden rounded-lg aspect-video">
              <img
                alt="BBIS students in modern classroom"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-110"
                src="/lovable-uploads/019c69ba-d62a-4919-bafb-f627fa588f2c.jpg"
              />
            </div>
            <div className="relative overflow-hidden rounded-lg aspect-video">
              <img
                alt="Students collaborating in lab environment"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-110"
                src="/lovable-uploads/a01925c6-03be-4d10-a1bc-1f0c0b8b6956.jpg"
              />
            </div>
          </div>

          {/* Student Testimonials */}
          <div className="mx-auto max-w-5xl">
            <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
              What Students Say
            </h3>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  name: "Priya Sharma",
                  year: "3rd Year BBIS",
                  quote:
                    "The hands-on lab experience and faculty support have been incredible. I feel truly prepared for a career in data analytics.",
                },
                {
                  name: "Rahul Patel",
                  year: "2nd Year BBIS",
                  quote:
                    "KUSOM's tech-driven approach and collaborative culture helped me build real-world projects that impressed recruiters.",
                },
                {
                  name: "Anjali Thapa",
                  year: "4th Year BBIS",
                  quote:
                    "The combination of strong academics, supportive community, and beautiful campus makes KUSOM the perfect place to grow.",
                },
              ].map((testimonial, index) => (
                <Card key={index} className="bg-card">
                  <CardHeader>
                    <CardDescription className="text-primary font-medium">
                      {testimonial.name}
                    </CardDescription>
                    <p className="text-xs text-muted-foreground">
                      {testimonial.year}
                    </p>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-foreground italic">
                      "{testimonial.quote}"
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Campus Comparison */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl mb-4">
              Two World-Class Campuses
            </h2>
            <p className="text-lg text-muted-foreground">
              Experience the best of both worlds with KU Dhulikhel's serene
              environment and KUSOM Center's urban advantages.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 max-w-6xl mx-auto">
            <Card className="border-2 border-primary/20">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <MapPin className="h-6 w-6 text-primary" />
                  <CardTitle className="text-2xl">
                    KU Dhulikhel Campus
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {[
                    "Peaceful environment conducive to focused study",
                    "Central library with extensive digital resources",
                    "State-of-the-art sports facilities and gym",
                    "University-wide cultural and academic events",
                    "Residential facilities with hostel options",
                    "Beautiful natural surroundings and hiking trails",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="mt-1 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                      <span className="text-sm text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 border-accent/20">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Building2 className="h-6 w-6 text-accent" />
                  <CardTitle className="text-2xl">KUSOM Center</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {[
                    "Smart classrooms with advanced AV technology",
                    "Modern MIS labs with latest software and hardware",
                    "Student lounges and collaborative study areas",
                    "Well-equipped cafeteria and refreshment zones",
                    "Easy access to Kathmandu's business district",
                    "Industry connect and professional networking opportunities",
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="mt-1 h-1.5 w-1.5 rounded-full bg-accent flex-shrink-0" />
                      <span className="text-sm text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Section 8: International Students */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <Globe className="h-12 w-12 mx-auto text-primary mb-4" />
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl mb-4">
              International & Exchange Students Welcome
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join a diverse, inclusive community that celebrates global
              perspectives and cultural exchange.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
            {[
              {
                icon: <Globe className="h-6 w-6" />,
                title: "International Admissions",
                description:
                  "Streamlined application process for international students.",
              },
              {
                icon: <Heart className="h-6 w-6" />,
                title: "Cultural Integration",
                description: "Programs to help you feel at home in Nepal.",
              },
              {
                icon: <Users className="h-6 w-6" />,
                title: "Student Community",
                description: "Connect with students from around the world.",
              },
              {
                icon: <Award className="h-6 w-6" />,
                title: "Support Services",
                description:
                  "Dedicated assistance for visa, housing, and academics.",
              },
            ].map((item, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                    {item.icon}
                  </div>
                  <CardTitle className="text-base">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Section 9: More Testimonials */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl mb-4">
              Student Success Stories
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
            {[
              {
                name: "Suman Adhikari",
                role: "BBIS Graduate, Data Analyst at Fintech Corp",
                quote:
                  "The MIS labs at KUSOM gave me hands-on experience with real industry tools. I felt confident from day one at my job.",
                focus: "Labs & Technology",
              },
              {
                name: "Nisha Tamang",
                role: "4th Year BBIS Student",
                quote:
                  "My professors didn't just teach concepts—they mentored me through projects and helped me think like a business analyst.",
                focus: "Faculty Support",
              },
              {
                name: "Arjun Basnet",
                role: "BBIS Alumni, Business Intelligence Developer",
                quote:
                  "Working on real-world projects with industry partners prepared me for challenges I face every day in my career.",
                focus: "Real Projects",
              },
            ].map((story, index) => (
              <Card
                key={index}
                className="bg-gradient-to-br from-card to-secondary"
              >
                <CardHeader>
                  <div className="mb-2">
                    <p className="font-semibold text-foreground">
                      {story.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {story.role}
                    </p>
                  </div>
                  <Badge variant="outline" className="w-fit">
                    {story.focus}
                  </Badge>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-foreground italic">
                    "{story.quote}"
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Section 10: Internal Links */}
      <section
        id="contact"
        className="py-20 bg-primary text-primary-foreground"
      >
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl mb-4">
              Explore More About BBIS
            </h2>
            <p className="text-lg text-primary-foreground/90">
              Discover everything KUSOM's BBIS program has to offer.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 max-w-4xl mx-auto">
            {[
              {
                label: "BBIS Curriculum",
                icon: <BookOpen className="h-5 w-5" />,
              },
              {
                label: "Faculty Profiles",
                icon: <Users className="h-5 w-5" />,
              },
              {
                label: "Research & Projects",
                icon: <Microscope className="h-5 w-5" />,
              },
              {
                label: "Student Life",
                icon: <Heart className="h-5 w-5" />,
              },
              {
                label: "Careers & Outcomes",
                icon: <Trophy className="h-5 w-5" />,
              },
              {
                label: "Apply Now",
                icon: <Rocket className="h-5 w-5" />,
              },
            ].map((link, index) => (
              <Button
                key={index}
                variant="outline"
                className="border-primary-foreground/20 text-primary-foreground h-auto py-4 justify-start gap-3 bg-primary-light"
              >
                {link.icon}
                <span>{link.label}</span>
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-background py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-3 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <GraduationCap className="h-8 w-8 text-primary" />
                <div>
                  <p className="font-semibold text-foreground">
                    Kathmandu University
                  </p>
                  <p className="text-sm text-muted-foreground">
                    School of Management
                  </p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Empowering future business leaders through innovative education
                and technology.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-4">
                Quick Links
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    About KUSOM
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Programs
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Admissions
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-4">
                Connect With Us
              </h3>
              <ul className="space-y-2 text-sm">
                <li className="text-muted-foreground">
                  Balkumari, Lalitpur, Nepal
                </li>
                <li className="text-muted-foreground">Phone: +977-1-5190000</li>
                <li className="text-muted-foreground">
                  Email: info@kusom.edu.np
                </li>
              </ul>
            </div>
          </div>

          <Separator className="mb-6" />

          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © 2025 Kathmandu University School of Management. All rights
              reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
export default Index;
