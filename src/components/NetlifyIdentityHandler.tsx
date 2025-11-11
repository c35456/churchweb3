'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    netlifyIdentity?: any;
  }
}

export default function NetlifyIdentityHandler() {
  useEffect(() => {
    // Check if we're on the admin page - if so, don't redirect
    if (window.location.pathname.startsWith('/admin')) {
      return;
    }

    // Load Netlify Identity widget
    const script = document.createElement('script');
    script.src = 'https://identity.netlify.com/v1/netlify-identity-widget.js';
    script.async = true;
    script.onload = () => {
      if (window.netlifyIdentity) {
        window.netlifyIdentity.on('init', (user: any) => {
          // Check if there's an invite token in the URL
          const hash = window.location.hash;
          if (hash.includes('invite_token=') || hash.includes('confirmation_token=')) {
            // Redirect to admin page to complete the invite
            window.location.href = '/admin/';
          }
        });
        
        // Also check immediately in case the hash is already there
        const hash = window.location.hash;
        if (hash.includes('invite_token=') || hash.includes('confirmation_token=')) {
          window.location.href = '/admin/';
        }
      }
    };
    document.head.appendChild(script);

    return () => {
      // Cleanup if needed
    };
  }, []);

  return null;
}

