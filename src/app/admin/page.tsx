'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    netlifyIdentity?: any;
    CMS?: any;
    DecapCMS?: any;
  }
}

export default function AdminPage() {
  useEffect(() => {
    console.log('Admin page mounted');

    // Add config link to head if it doesn't exist (required for Decap CMS)
    const existingLink = document.querySelector('link[rel="cms-config-url"]');
    if (!existingLink) {
      const link = document.createElement('link');
      link.href = '/admin/config.yml';
      link.type = 'text/yaml';
      link.rel = 'cms-config-url';
      document.head.appendChild(link);
      console.log('Added config link to head:', link.href);
    } else {
      console.log('Config link already exists');
    }

    // Load scripts and initialize Decap CMS
    const loadScript = (src: string, onLoad?: () => void) => {
      const script = document.createElement('script');
      script.src = src;
      script.async = true;
      if (onLoad) script.onload = onLoad;
      script.onerror = () => {
        console.error(`Failed to load script: ${src}`);
      };
      document.head.appendChild(script);
      return script;
    };

    // Load Netlify Identity
    loadScript('https://identity.netlify.com/v1/netlify-identity-widget.js', () => {
      console.log('Netlify Identity loaded');
      if (window.netlifyIdentity) {
        // Initialize Identity
        window.netlifyIdentity.init();
        
        window.netlifyIdentity.on('init', (user: any) => {
          console.log('Netlify Identity initialized', user);
          // If there's an invite/confirmation token in the URL, handle it
          const hash = window.location.hash;
          if (hash.includes('invite_token=') || hash.includes('confirmation_token=')) {
            // The widget will handle the token automatically
            // After successful confirmation, redirect will happen
            window.netlifyIdentity.on('login', () => {
              window.location.href = '/admin/';
            });
          } else if (!user) {
            // Show login modal if no user
            window.netlifyIdentity.on('login', () => {
              window.location.href = '/admin/';
            });
          }
        });
      }
    });

    // Load Decap CMS
    loadScript('https://unpkg.com/decap-cms@^3.0.0/dist/decap-cms.js', () => {
      console.log('Decap CMS script loaded');
      console.log('window.CMS:', window.CMS);
      console.log('window.DecapCMS:', window.DecapCMS);
      
      // Check if CMS initialized
      setTimeout(() => {
        const cms = window.CMS || window.DecapCMS;
        if (cms) {
          console.log('CMS found:', cms);
        } else {
          console.warn('CMS not found on window object');
        }
      }, 1000);
    });
  }, []);

  return (
    <div 
      id="nc-root" 
      style={{ 
        minHeight: '100vh',
        width: '100%',
        position: 'relative'
      }} 
    />
  );
}

