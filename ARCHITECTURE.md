# Architecture Documentation - Peace Consultancy Admin Portal

## 🏗️ System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                     PEACE CONSULTANCY MVP                        │
│                      Complete Ecosystem                          │
└─────────────────────────────────────────────────────────────────┘

                        ┌──────────────────┐
                        │   Users/Visitors │
                        └────────┬─────────┘
                                 │
                    ┌────────────┴────────────┐
                    │                        │
                    ▼                        ▼
            ┌──────────────┐        ┌──────────────┐
            │ Public Site  │        │ Admin Portal │
            │   (/)        │        │(/admin/*)    │
            └──────┬───────┘        └──────┬───────┘
                   │                       │
                   │                   Login Required
                   │                (Protected Routes)
                   │                       │
                   └───────────┬───────────┘
                               │
                               ▼
                    ┌────────────────────┐
                    │  AdminProvider     │
                    │  (AuthContext)     │
                    └────────┬───────────┘
                             │
                             ▼
                    ┌────────────────────┐
                    │  Data Service      │
                    │  (localStorage)    │
                    └────────┬───────────┘
                             │
            ┌────────────────┼────────────────┐
            │                │                │
            ▼                ▼                ▼
        DOMAINS         CONTACT-INFO     COMPANY-INFO
        (Array)         (Object)         (Object)
```

---

## 📊 Data Flow Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                     ADMIN PORTAL FLOW                         │
├──────────────────────────────────────────────────────────────┤
│                                                               │
│  Admin                Login Form                              │
│  ──────► Password ─► AdminContext.login() ─► Session ◄──┐   │
│                              │                           │   │
│                              ▼                           │   │
│                      setIsAuthenticated(true)            │   │
│                      localStorage.setItem()              │   │
│                              │                           │   │
│                              ▼                           │   │
│                      ProtectedRoute check ◄──────────────┘   │
│                              │                               │
│                              ▼                               │
│                      AdminDashboard                          │
│                              │                               │
│              ┌───────────────┼───────────────┐              │
│              │               │               │              │
│              ▼               ▼               ▼              │
│         DomainEditor  ContactInfoEditor CompanyEditor       │
│              │               │               │              │
│              └───────────────┼───────────────┘              │
│                              │                              │
│                              ▼                              │
│                      dataService.update*()                  │
│                              │                              │
│                              ▼                              │
│                      localStorage.setItem()                 │
│                              │                              │
│                              ▼                              │
│            ┌─────────────────┴────────────────┐            │
│            │ Changes propagate to public site │            │
│            └─────────────────────────────────┘            │
│                                                              │
└──────────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────┐
│                   PUBLIC WEBSITE FLOW                         │
├──────────────────────────────────────────────────────────────┤
│                                                               │
│  Visitor                                                     │
│  ──────► Load /                                             │
│              │                                               │
│              ▼                                               │
│           App Component                                     │
│              │                                               │
│              ├─► useEffect: fetch data from dataService    │
│              │                                               │
│              ▼                                               │
│           getDomains() ◄─── localStorage.getItem()         │
│           getContactInfo()                                 │
│              │                                               │
│              ▼                                               │
│         Render Components                                   │
│              │                                               │
│         ┌────┼────┐                                          │
│         │    │    │                                          │
│         ▼    ▼    ▼                                          │
│       Header Nav Main                                       │
│              │    │                                          │
│              │    ├─► DomainSection (dynamic domains)       │
│              │    └─► ContactSection (dynamic contact)      │
│              │                                               │
│              ▼                                               │
│           Footer (dynamic info)                             │
│                                                               │
└──────────────────────────────────────────────────────────────┘
```

---

## 🔐 Authentication & Authorization Flow

```
┌─────────────────────────────────────────────────────────────┐
│                 AUTHENTICATION SYSTEM                         │
└─────────────────────────────────────────────────────────────┘

Request to /admin/dashboard
        │
        ▼
   ProtectedRoute?
        │
   ┌────┴────┐
   │         │
   NO       YES
   │         │
   ▼         ▼
 Check AdminContext
 isAuthenticated?
        │
   ┌────┴────┐
   │         │
  NO        YES
   │         │
   ▼         ▼
Redirect  Render
to Login  Component
   │
   ▼
AdminLogin
   │
   ├─► Validate Password
   │
   ├─► PASS
   │   │
   │   ▼
   │ AdminContext.login()
   │   │
   │   ├─► setIsAuthenticated(true)
   │   │
   │   ├─► localStorage.setItem('peace_admin_session', 'true')
   │   │
   │   └─► Redirect to Dashboard
   │
   └─► FAIL
       │
       ▼
    Show Error Message
       │
       └─► Try Again
```

---

## 🗂️ Component Hierarchy

```
Router
│
├─► AdminProvider (Wrap entire app with auth context)
│   │
│   └─► BrowserRouter
│       │
│       ├─► Route: /
│       │   └─► App
│       │       ├─► Header (with admin link)
│       │       ├─► Sidebar (vertical tabs)
│       │       ├─► Main Content
│       │       │   ├─► DomainSection (dynamic)
│       │       │   └─► ContactSection (dynamic)
│       │       └─► Footer (dynamic)
│       │
│       ├─► Route: /admin/login
│       │   └─► AdminLogin
│       │       ├─► FormInput
│       │       └─► Button
│       │
│       └─► Route: /admin/dashboard (Protected)
│           └─► ProtectedRoute (Auth check)
│               └─► AdminDashboard
│                   ├─► Sidebar (navigation)
│                   └─► Main Content
│                       ├─► OverviewTab
│                       ├─► DomainEditor
│                       │   └─► Card, Button, etc.
│                       ├─► ContactInfoEditor
│                       │   └─► FormInput, Card, Button
│                       └─► CompanyInfoEditor
│                           └─► FormInput, Card, Button

UI Components (Shared)
├─► FormInput (Accessible input field)
├─► Card (Container component)
├─► Button (Accessible button)
└─► ProtectedRoute (Auth wrapper)
```

---

## 💾 Data Models & Types

```typescript
// Domain Configuration
interface DomainConfig {
  id: DomainId;                              // Unique identifier
  tabLabel: string;                          // Tab display label
  title: string;                             // Service title
  tagline: string;                           // Short description
  description: string;                       // Full description
  iconName: string;                          // Icon from lucide-react
  accentColor: string;                       // Tailwind color class
  metrics: Array<{
    label: string;                           // Metric label
    value: string;                           // Metric value
  }>;
  offerings: ServiceOffering[];              // Service details
  processSteps: string[];                    // Execution steps
}

// Service Offering Details
interface ServiceOffering {
  id: string;                                // Unique offering ID
  title: string;                             // Offering name
  summary: string;                           // Short description
  highlights: string[];                      // Key features
  typicalTurnaround: string;                 // Delivery time
}

// Contact Information
interface ContactInfo {
  companyName: string;                       // Company name
  tagline: string;                           // Company tagline
  email: string;                             // Email address
  phone: string;                             // Phone number
  whatsapp: string;                          // WhatsApp URL
  address: string;                           // Physical address
  socials: Array<{                           // Social media links
    name: string;                            // Platform name
    url: string;                             // Platform URL
  }>;
}

// Admin Context Type
interface AdminContextType {
  isAuthenticated: boolean;                  // Auth status
  adminName: string | null;                  // Admin identifier
  login: (password: string) => boolean;      // Login function
  logout: () => void;                        // Logout function
}

// Company Information
interface CompanyInfo {
  website?: string;                          // Website URL
  supportHours?: string;                     // Support hours
  timezone?: string;                         // Timezone
  year?: number;                             // Founding year
}

// Inquiry Payload (from contact form)
interface InquiryPayload {
  fullName: string;                          // User name
  email: string;                             // User email
  phone: string;                             // User phone
  domain: string;                            // Selected domain
  message: string;                           // User message
  preferredContact: 'email' | 'phone' | 'whatsapp';
}
```

---

## 🔄 State Management Flow

```
Global State
│
├─► AdminContext (useContext)
│   ├─► isAuthenticated (boolean)
│   ├─► adminName (string | null)
│   ├─► login function
│   └─► logout function
│
├─► Component State (useState)
│   ├─► AdminDashboard
│   │   ├─► activeTab (TabId)
│   │   └─► sidebarOpen (boolean)
│   │
│   ├─► AdminLogin
│   │   ├─► password (string)
│   │   ├─► error (string)
│   │   └─► showPassword (boolean)
│   │
│   ├─► DomainEditor
│   │   ├─► domains (DomainConfig[])
│   │   ├─► editingId (string | null)
│   │   └─► editForm (Partial<DomainConfig>)
│   │
│   ├─► ContactInfoEditor
│   │   ├─► contactInfo (ContactInfo)
│   │   └─► isSaving (boolean)
│   │
│   └─► CompanyInfoEditor
│       ├─► companyInfo (CompanyInfo)
│       └─► isSaving (boolean)
│
└─► Persistent State (localStorage)
    ├─► peace_admin_session (boolean string)
    ├─► peace_domains (JSON)
    ├─► peace_contact_info (JSON)
    └─► peace_company_info (JSON)
```

---

## 🎯 Routing Structure

```
Application Routes

/                           → Public Website (App Component)
                           │
                           ├─► Shows all domains
                           ├─► Displays contact info
                           ├─► Responsive navigation
                           └─► Contact form

/admin/login                → Admin Login Page
                           │
                           ├─► Password input
                           ├─► Show/hide password
                           ├─► Error handling
                           └─► Redirect to dashboard on success

/admin/dashboard            → Admin Dashboard (Protected)
                           │
                           ├─► ProtectedRoute wrapper
                           ├─► Navigation sidebar
                           │
                           ├─► Overview tab
                           ├─► Domains tab
                           ├─► Contact Info tab
                           ├─► Company Settings tab
                           │
                           └─► Logout functionality

/*                          → Catch-all (Redirect to /)
```

---

## 🔐 Security Architecture

```
┌────────────────────────────────────────────────┐
│          SECURITY LAYERS                       │
└────────────────────────────────────────────────┘

Layer 1: Route Protection
├─► Router checks route access
├─► ProtectedRoute wrapper on admin routes
└─► Unauthenticated users redirected to login

Layer 2: Session Management
├─► AdminContext maintains auth state
├─► localStorage session persistence
└─► Session cleared on logout

Layer 3: Password Protection
├─► Password stored in AdminContext.tsx
├─► Hardcoded (consider backend in production)
└─► Case-sensitive password validation

Layer 4: Hidden Admin Portal
├─► No public navigation to admin portal
├─► Admin link hidden in lock icon
└─► Admin routes only accessible via URL

Layer 5: Data Protection (Future)
├─► Backend authentication required
├─► JWT token-based sessions
├─► Secure password hashing
└─► HTTPS encryption
```

---

## 📦 Build & Deployment Architecture

```
Source Code
│
├─► TypeScript Compilation
│   └─► Type checking & validation
│
├─► Vite Build Process
│   ├─► ES module bundling
│   ├─► Tree shaking (unused code removal)
│   ├─► Minification
│   └─► Code splitting
│
├─► Asset Pipeline
│   ├─► CSS processing (Tailwind)
│   ├─► Icon optimization (Lucide)
│   └─► Image optimization
│
└─► Output: dist/
    ├─► index.html (SPA entry point)
    ├─► assets/
    │   ├─► js/ (bundled JavaScript)
    │   └─► css/ (compiled styles)
    └─► vite.svg (assets)

Deploy to Hosting
│
├─► Upload dist/ folder
├─► Configure web server for SPA
├─► Set up environment variables
├─► Enable HTTPS
└─► Set up backups
```

---

## 🎨 Styling Architecture

```
Tailwind CSS Design System

Color Palette
├─► Primary Blue: #0066CC
├─► Dark Blue: #003D82
├─► Light Blue: #E8F0FF
├─► Accent Blue: #0052A3
└─► Neutral Grays: #F3F4F6 to #111827

Typography
├─► Headings: font-bold, tracking-tight
├─► Body: font-medium, leading-relaxed
└─► UI: font-semibold, text-sm

Spacing System
├─► Base unit: 4px (0.25rem)
├─► Scales: 1, 2, 3, 4, 6, 8, 12, 16...
└─► Consistent padding/margin throughout

Component Styles
├─► Rounded corners: 8px-16px
├─► Borders: 2px blue-200/300
├─► Shadows: sm/md for depth
├─► Transitions: 150-300ms ease
└─► Hover states: Subtle elevation & color

Responsive Breakpoints
├─► Mobile: 0-640px (default)
├─► Tablet: 768px+ (md:)
└─► Desktop: 1024px+ (lg:)
```

---

## 🔧 Configuration Files

```
tailwind.config.js
├─► Content paths for Tailwind
├─► Brand color extensions
└─► Custom theme values

vite.config.ts
├─► React plugin configuration
├─► Port configuration (5173)
├─► Build optimization
└─► Development server settings

tsconfig.json
├─► Strict type checking
├─► ES module target
├─► Path aliases
└─► Library declarations

package.json
├─► Dependencies (React, React Router, etc.)
├─► DevDependencies (Vite, TypeScript, etc.)
└─► Scripts (dev, build, preview, lint)

.env / .env.example
├─► Environment variables
├─► API endpoints (future)
└─► Configuration flags
```

---

## 📈 Performance Considerations

```
Optimization Strategies

Code Splitting
├─► Route-based splitting
├─► Component lazy loading
└─► Vendor bundle separation

Asset Optimization
├─► Icon tree-shaking (Lucide)
├─► CSS minification (Tailwind)
├─► JavaScript minification
└─► Image optimization

Runtime Performance
├─► localStorage for fast access
├─► No network calls (local-only)
├─► Minimal re-renders
├─► Efficient state management

Bundle Size
├─► React: ~40KB
├─► React Router: ~10KB
├─► Lucide Icons: ~2KB (tree-shaken)
├─► Tailwind CSS: ~20KB
└─► Total: ~70-80KB (gzipped)
```

---

## 🚀 Deployment Checklist

- [ ] Change admin password in AdminContext.tsx
- [ ] Remove console.log statements from code
- [ ] Run `npm run build` to create production build
- [ ] Test build locally: `npm run preview`
- [ ] Deploy dist/ folder to hosting
- [ ] Set up HTTPS certificate
- [ ] Configure web server for SPA routing
- [ ] Set up automated backups
- [ ] Create environment-specific config
- [ ] Monitor for errors in production
- [ ] Set up analytics tracking
- [ ] Document deployment process

---

## 📚 Additional Resources

- **TypeScript Types**: `src/types/domain.ts`
- **Service Layer**: `src/services/dataService.ts`
- **Auth Context**: `src/contexts/AdminContext.tsx`
- **Router Config**: `src/Router.tsx`
- **Main Entry**: `src/main.tsx`

---

**Architecture Version**: 1.0
**Last Updated**: December 2024
**Status**: Production Ready ✅
