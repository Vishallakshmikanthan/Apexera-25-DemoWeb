import React from 'react';

type IconProps = React.SVGProps<SVGSVGElement> & { className?: string };

export const IeeeLogo: React.FC<IconProps> = ({ className }) => (
    <svg className={className} viewBox="0 0 120 32" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        {/* Placeholder for IEEE Logo */}
        <text x="10" y="22" fontFamily="Arial, sans-serif" fontSize="20" fontWeight="bold">IEEE</text>
    </svg>
);

export const EpsLogo: React.FC<IconProps> = ({ className }) => (
    <svg className={className} viewBox="0 0 180 32" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        {/* Placeholder for IEEE EPS Logo */}
         <text x="10" y="22" fontFamily="Arial, sans-serif" fontSize="16" fontWeight="bold">IEEE EPS</text>
    </svg>
);

export const SairamLogo: React.FC<IconProps> = ({ className }) => (
    <svg className={className} viewBox="0 0 150 32" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        {/* Placeholder for IEEE Sairam Logo */}
        <text x="10" y="22" fontFamily="Arial, sans-serif" fontSize="16" fontWeight="bold">IEEE Sairam</text>
    </svg>
);

export const EnsavLogo: React.FC<IconProps> = ({ className }) => (
    <svg className={className} viewBox="0 0 150 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        {/* Placeholder for ENSAV CLUB Logo */}
       <text x="10" y="28" fontFamily="Arial, sans-serif" fontSize="16" fontWeight="bold">ENSAV CLUB</text>
    </svg>
);

export const SairamInstitutionsLogo: React.FC<IconProps> = ({ className }) => (
    <svg className={className} viewBox="0 0 200 40" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        {/* Placeholder for Sairam Institutions Logo */}
        <text x="10" y="28" fontFamily="Arial, sans-serif" fontSize="16" fontWeight="bold">Sairam Institutions</text>
    </svg>
);
