'use client';

import { useEffect } from 'react';

declare global {
  interface Window {
    netlifyIdentity?: any;
  }
}

export default function NetlifyIdentityHandler() {
  useEffect(() => {
    // Check immediately for any Identity tokens in the URL hash
    const hash = window.location.hash;
    const hasToken = hash.includes('invite_token=') || 
                     hash.includes('confirmation_token=') || 
                     hash.includes('access_token=') ||
                     hash.includes('token=');
    
    if (hasToken && !window.location.pathname.startsWith('/admin')) {
      // Redirect to admin page immediately to handle the token
      window.location.href = '/admin/' + hash;
      return;
    }

    // If we're already on admin page, don't load the widget here (admin page handles it)
    if (window.location.pathname.startsWith('/admin')) {
      return;
    }

    // Load Netlify Identity widget for other pages
    const script = document.createElement('script');
    script.src = 'https://identity.netlify.com/v1/netlify-identity-widget.js';
    script.async = true;
    script.onload = () => {
      if (window.netlifyIdentity) {
        window.netlifyIdentity.on('init', (user: any) => {
          // Double-check for tokens after widget loads
          const currentHash = window.location.hash;
          if (currentHash.includes('invite_token=') || 
              currentHash.includes('confirmation_token=') ||
              currentHash.includes('access_token=')) {
            window.location.href = '/admin/' + currentHash;
          }
        });
      }
    };
    document.head.appendChild(script);

    return () => {
      // Cleanup if needed
    };
  }, []);

  return null;
}

