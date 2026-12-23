# Peace Consultancy - Admin Portal Guide

## Overview

This website now includes a secure admin portal where the owner can manage all website content dynamically without editing code.

## Accessing the Admin Portal

### URL
```
http://localhost:5173/admin/login
```

### Credentials
- **Admin Password**: `PeaceConsultancy@123`

**Important**: Change this password in `src/contexts/AdminContext.tsx` after first login for security.

## Admin Portal Features

### 1. Dashboard Overview
The main dashboard provides quick access to all administrative functions:
- Manage Domains
- Contact Information
- Company Settings
- Quick statistics and tips

### 2. Manage Domains
In the "Manage Domains" section, you can:
- **View all service domains** - See all services currently offered
- **Edit domain details** - Update title, tagline, description
- **Edit offerings** - Add/remove service offerings
- **Edit metrics** - Update performance metrics displayed
- **Delete domains** - Remove services from the website
- **Add domains** - Create new service offerings (coming soon)

Each domain includes:
- Tab label (e.g., "1. Logistics Support")
- Service title and tagline
- Detailed description
- Performance metrics
- Service offerings with turnaround times
- Process steps

### 3. Contact Information
Update the company's contact details:
- **Company Name** - Legal entity name
- **Tagline** - Company mission/value proposition
- **Email** - Primary contact email
- **Phone** - Contact phone number
- **Address** - Physical location
- **WhatsApp** - WhatsApp contact link

**Social Media Links**:
- Add multiple social platforms (LinkedIn, Instagram, Twitter, Facebook, etc.)
- Each link includes platform name and URL
- Add or remove links as needed

### 4. Company Settings
Configure company-wide information:
- **Website URL** - Your company website
- **Support Hours** - Customer support availability
- **Timezone** - Company timezone (e.g., IST / UTC+5:30)
- **Founding Year** - Company establishment year

**Admin Options**:
- **Reset to Defaults** - Restore all content to original state (use with caution!)

## Security Features

### Authentication
- Secure password-protected login
- Session management using localStorage
- Automatic logout on browser close (recommended)

### Access Control
- **Public users** cannot access admin portal
- Admin portal is completely hidden from regular website visitors
- Admin portal URL is not visible or linked from public pages
- Only password-authenticated users can modify content

### Best Practices
1. **Change the default password** immediately after setup
2. **Keep your password secure** - Don't share it
3. **Log out after each session** - Click the "Logout" button
4. **Clear browser cache** if sharing a computer
5. **Enable browser's "Remember passwords" feature** only on personal devices

## Data Storage

### Current Implementation
All data is stored in the browser's **localStorage**. This means:
- Changes persist across browser sessions
- Data is specific to this browser/device
- Clearing browser data will reset changes

### For Production
To use a backend database instead:
1. Create a Node.js/Express backend
2. Set up a database (PostgreSQL, MongoDB, etc.)
3. Update `src/services/dataService.ts` to call API endpoints
4. Implement proper authentication and authorization

Example API endpoints to implement:
```
POST   /api/domains          - Create domain
GET    /api/domains          - Get all domains
PUT    /api/domains/:id      - Update domain
DELETE /api/domains/:id      - Delete domain
PUT    /api/contact-info     - Update contact info
PUT    /api/company-info     - Update company info
```

## Workflow Examples

### Example 1: Update Contact Email
1. Go to Admin Portal (`http://localhost:5173/admin/login`)
2. Enter password: `PeaceConsultancy@123`
3. Click "Contact Info" in sidebar
4. Update the email field
5. Click "Save Changes"
6. Changes appear on website immediately

### Example 2: Add a Social Media Link
1. Navigate to "Contact Info"
2. Scroll to "Social Media Links"
3. Click "Add Link"
4. Enter platform name (e.g., "YouTube")
5. Enter URL (e.g., "https://youtube.com/@peaceconsultancy")
6. Click "Save Changes"

### Example 3: Modify a Service Offering
1. Navigate to "Manage Domains"
2. Find the domain you want to edit
3. Click the "Edit" button (pencil icon)
4. Update the details you want to change
5. Click "Save Changes"

## Responsive Design

The website is fully responsive with:
- **Mobile-friendly admin interface** - Works on phones and tablets
- **Desktop optimized** - Full-featured admin dashboard on larger screens
- **Touch-friendly** - Buttons and inputs are sized for touch interaction
- **Flexible layouts** - Adapts to different screen sizes

## Accessibility Features

The website includes:
- **ARIA labels** for screen readers
- **Semantic HTML** for proper document structure
- **Keyboard navigation** support
- **Color contrast** compliance (WCAG AA standard)
- **Focus management** for accessibility
- **Form validation** with clear error messages
- **Proper heading hierarchy**

### Using with Screen Readers
- All interactive elements are properly labeled
- Form inputs have associated labels
- Error messages are announced
- Tab navigation works as expected

## Troubleshooting

### Admin Portal Not Loading
- **Check URL**: Ensure you're accessing `/admin/login`
- **Check browser cache**: Clear browser cache and try again
- **Check JavaScript console**: Look for errors (press F12)

### Password Not Working
- **Check capslock**: Password is case-sensitive
- **Try default password**: `PeaceConsultancy@123`
- **Check password in code**: Verify it matches `ADMIN_PASSWORD` in `AdminContext.tsx`

### Changes Not Appearing
- **Refresh page**: Sometimes changes need a page refresh
- **Check localStorage**: Open DevTools → Application → Local Storage
- **Check domain ID**: Ensure you're editing the correct domain

### Session Lost
- **Re-login**: Your session may have expired
- **Check localStorage**: You may have cleared browser data
- **Check session key**: Look for `peace_admin_session` in localStorage

## Support & Maintenance

### Regular Tasks
- Review and update service offerings quarterly
- Update contact information as needed
- Monitor social media links for validity
- Test admin portal regularly

### Backup Your Data
Before making major changes:
1. Open DevTools (F12)
2. Go to Application → Local Storage
3. Take a screenshot or export the data
4. Consider backing it up

### Need Help?
- Check this guide for common issues
- Review error messages in browser console (F12)
- Look at the HTML source for validation issues

## Technical Details

### File Structure
```
src/
├── admin/
│   ├── contexts/
│   │   └── AdminContext.tsx       - Authentication & state
│   ├── pages/
│   │   ├── AdminLogin.tsx         - Login page
│   │   └── AdminDashboard.tsx     - Main admin interface
│   └── components/
│       └── admin/
│           ├── DomainEditor.tsx   - Domain management
│           ├── ContactInfoEditor.tsx
│           └── CompanyInfoEditor.tsx
├── services/
│   └── dataService.ts             - Data persistence layer
├── components/
│   ├── ui/                        - Reusable UI components
│   └── ProtectedRoute.tsx         - Route authentication
└── Router.tsx                      - Main router setup
```

### Data Structure
```typescript
// Domain Configuration
{
  id: string;
  tabLabel: string;
  title: string;
  tagline: string;
  description: string;
  iconName: string;
  accentColor: string;
  metrics: Array<{ label: string; value: string }>;
  offerings: Array<{
    id: string;
    title: string;
    summary: string;
    highlights: string[];
    typicalTurnaround: string;
  }>;
  processSteps: string[];
}

// Contact Info
{
  companyName: string;
  tagline: string;
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  socials: Array<{ name: string; url: string }>;
}
```

## Future Enhancements

Planned features:
- [ ] User profile management
- [ ] Email notifications for inquiries
- [ ] Analytics dashboard
- [ ] Inquiry management system
- [ ] Bulk import/export
- [ ] Multi-language support
- [ ] Advanced domain builder
- [ ] Team member management

---

**Last Updated**: December 2024
**Version**: 1.0
