import { FaBars, FaTimes, FaCode, FaGithub, FaLinkedin, FaEnvelope, FaFileAlt } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { IconType } from 'react-icons';

interface IconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
}

export function Logo({ className, ...props }: IconProps) {
  return <FaCode className={className || 'w-6 h-6'} {...props} />;
}

export function MenuIcon({ className, ...props }: IconProps) {
  return <FaBars className={className || 'w-6 h-6'} {...props} />;
}

export function CloseIcon({ className, ...props }: IconProps) {
  return <FaTimes className={className || 'w-6 h-6'} {...props} />;
}

// Social media and utility icons
export const GithubIcon = FaGithub;
export const TwitterIcon = FaXTwitter; // Using the new X (Twitter) icon
export const LinkedInIcon = FaLinkedin;
export const EmailIcon = FaEnvelope;
export const FileIcon = FaFileAlt;

// Export the IconType for type safety when passing icons as props
export type { IconType };