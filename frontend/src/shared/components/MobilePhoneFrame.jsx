import React from 'react';

/**
 * Full-screen responsive Web Shell for Laptop, Desktop, Tablet, and Mobile browsers.
 */
const MobilePhoneFrame = ({ children }) => {
  return (
    <div className="min-h-screen min-h-[100dvh] w-full max-w-full overflow-x-hidden bg-kisan-bg flex flex-col">
      <div className="flex-1 flex flex-col w-full max-w-full min-w-0 overflow-x-hidden">
        {children}
      </div>
    </div>
  );
};

export default MobilePhoneFrame;
