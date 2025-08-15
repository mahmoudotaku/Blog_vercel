import { Card, CardContent } from "@/components/ui/card";
import animeProfilePath from "@assets/5811940880590948241_1751205245212.jpg";
import { 
  SiLinkedin, 
  SiInstagram, 
  SiX, 
  SiFacebook, 
  SiGithub 
} from "react-icons/si";
import { Sparkles, Code, GraduationCap } from "lucide-react";

export default function Home() {
  const socialLinks = [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/محمود-الباشا-7a6a15319/",
      icon: SiLinkedin,
      color: "gradient-linkedin",
      label: "محمود الباشا"
    },
    {
      name: "Instagram", 
      url: "https://www.instagram.com/mahmoudotaku24/",
      icon: SiInstagram,
      color: "gradient-instagram",
      label: "mahmoudotaku24"
    },
    {
      name: "X (Twitter)",
      url: "https://x.com/Mahmoud_Otaku24", 
      icon: SiX,
      color: "gradient-twitter",
      label: "Mahmoud_Otaku24"
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/profile.php?id=61554155240416",
      icon: SiFacebook, 
      color: "gradient-facebook",
      label: "محمود الباشا"
    },
    {
      name: "GitHub",
      url: "https://github.com/Clowns-gang",
      icon: SiGithub,
      color: "gradient-github",
      label: "Clowns-gang"
    }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">

      
      {/* Main Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen py-12">
        <div className="max-w-md mx-auto px-4">
          {/* Profile Card - Matching Reference Design */}
          <Card className="profile-card rounded-3xl p-8 relative overflow-hidden">
            
            <CardContent className="relative z-10 text-center">
              {/* Profile Image */}
              <div className="relative mb-6">
                <div className="w-24 h-24 mx-auto rounded-full overflow-hidden ring-4 ring-white/20 ring-offset-4 ring-offset-transparent">
                  <img 
                    src={animeProfilePath}
                    alt="mahmoudotaku24 Profile" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Name & Title */}
              <div className="mb-8">
                <p className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-2 font-medium">
                  ALIQUAM LOREM
                </p>
                <h1 className="text-2xl font-bold text-white mb-2">
                  mahmoudotaku24
                </h1>
                <p className="text-sm text-gray-300 leading-relaxed px-2">
                  طالب ثانية عام - محب للبرمجة والذكاء الاصطناعي
                </p>
              </div>

              {/* Social Buttons */}
              <div className="space-y-3 mb-6">
                {socialLinks.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <a 
                      key={index}
                      href={social.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className={`${social.color} w-full h-12 rounded-full flex items-center justify-between px-4 text-white text-sm font-medium`}
                    >
                      <span>{social.label}</span>
                      <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                        <IconComponent className="text-xs" />
                      </div>
                    </a>
                  );
                })}
              </div>


            </CardContent>
          </Card>

          {/* Bottom Text */}
          <div className="text-center mt-8">
            <p className="text-xs text-gray-500 uppercase tracking-[0.15em]">
              Student & Tech Enthusiast
            </p>
          </div>
        </div>
      </div>


    </div>
  );
}
