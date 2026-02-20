import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { base44 } from '@/api/base44Client';
import { pagesConfig } from '@/pages.config';

export default function NavigationTracker() {
    const location = useLocation();
    const { isAuthenticated } = useAuth();
    const { Pages, mainPage } = pagesConfig;

    const mainPageKey = mainPage ?? Object.keys(Pages)[0];

    // Log user activity when navigating to a page
    useEffect(() => {
        const pathname = location.pathname;
        let pageName;

        // Detect main page
        if (pathname === '/' || pathname === '') {
            pageName = mainPageKey;
        } else {
            // Remove leading slash and get first segment
            const pathSegment = pathname.replace(/^\//, '').split('/')[0];

            // Case-insensitive lookup
            const pageKeys = Object.keys(Pages);
            const matchedKey = pageKeys.find(
                key => key.toLowerCase() === pathSegment.toLowerCase()
            );

            pageName = matchedKey || null;
        }

        // ✅ SAFE logging (prevents crash if base44 is undefined)
        if (
            isAuthenticated &&
            pageName &&
            base44?.appLogs?.logUserInApp
        ) {
            base44.appLogs
                .logUserInApp(pageName)
                .catch(() => {
                    // logging should never break the app
                });
        }
    }, [location, isAuthenticated, Pages, mainPageKey]);

    return null;
}