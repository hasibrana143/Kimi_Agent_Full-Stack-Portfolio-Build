import { 
  RiReactjsFill, 
  RiNodejsFill, 
  RiBaseStationLine,
} from "react-icons/ri";
import { 
  SiTypescript, 
  SiPython, 
  SiPostgresql, 
  SiMongodb, 
  SiDocker, 
  SiGraphql, 
  SiNextdotjs 
} from "react-icons/si";
import { FaAws } from "react-icons/fa";

interface TechIconProps {
  name: string;
  className?: string;
  color?: string;
}

export function TechIcon({ name, className, color }: TechIconProps) {
  const iconProps = { className, style: { color }, size: 36 };
  
  switch (name) {
    case "React": return <RiReactjsFill {...iconProps} />;
    case "TypeScript": return <SiTypescript {...iconProps} />;
    case "Node.js": return <RiNodejsFill {...iconProps} />;
    case "Python": return <SiPython {...iconProps} />;
    case "PostgreSQL": return <SiPostgresql {...iconProps} />;
    case "MongoDB": return <SiMongodb {...iconProps} />;
    case "AWS": return <FaAws {...iconProps} />;
    case "Docker": return <SiDocker {...iconProps} />;
    case "GraphQL": return <SiGraphql {...iconProps} />;
    case "Next.js": return <SiNextdotjs {...iconProps} />;
    default: return <RiBaseStationLine {...iconProps} />;
  }
}
