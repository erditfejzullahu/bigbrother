"use client"

import Script from 'next/script';
import React from 'react'

const OtherAdScripts = () => {
  return (
    <>
        <Script
          id="3nbf4-script"
          strategy="afterInteractive"
          onLoad={() => {
            // Manually add the script if needed
            const script = document.createElement('script');
            script.src = 'https://3nbf4.com/act/files/tag.min.js?z=10286477';
            script.dataset.cfasync = 'false';
            script.async = true;
            document.head.appendChild(script);
          }}
        />
    </>
  )
}

export default OtherAdScripts