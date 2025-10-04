import React from 'react';

type IconProps = React.SVGProps<SVGSVGElement>;

export const QrCodeIcon: React.FC<IconProps> = (props) => (
  <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
    <rect width="100" height="100" fill="white"/>
    <rect x="10" y="10" width="30" height="30" fill="black"/>
    <rect x="15" y="15" width="20" height="20" fill="white"/>
    <rect x="20" y="20" width="10" height="10" fill="black"/>
    <rect x="60" y="10" width="30" height="30" fill="black"/>
    <rect x="65" y="15" width="20" height="20" fill="white"/>
    <rect x="70" y="20" width="10" height="10" fill="black"/>
    <rect x="10" y="60" width="30" height="30" fill="black"/>
    <rect x="15" y="65" width="20" height="20" fill="white"/>
    <rect x="20" y="70" width="10" height="10" fill="black"/>
    <path fillRule="evenodd" clipRule="evenodd" d="M50 50h10v10H50V50zm20 0h10v10H70V50zm-10 10h10v10H60V60zm-20 0h10v10H40V60zm30-10h10v10H70V50zm10 20h10v10H80V70zM40 70h10v10H40V70zm20 10h10v10H60V80zm-10 0h10v10H50V80zm-10-20h10v10H40V60zm40 30h10v10H80V90zm-30-10h10v10H50V80zm10 10h10v10H60V90zM40 90h10v10H40V90zm30-30h10v10H70V60z" fill="black"/>
  </svg>
);
