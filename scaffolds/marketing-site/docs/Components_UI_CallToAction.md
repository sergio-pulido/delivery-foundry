# CallToAction Component

A reusable call-to-action component with multiple variants that follows the platform's design system.

## Features

- **Multiple Variants**: Default, newsletter, explore, and contact
- **Customizable Content**: Override default text and buttons
- **Email Input Support**: Built-in newsletter subscription form
- **Responsive Design**: Works on all screen sizes
- **Internationalization**: Full i18n support
- **Consistent Styling**: Matches the platform's design system

## Usage

### Basic Usage

```tsx
import { CallToAction } from '@/components/ui';

// Default variant
<CallToAction />

// Newsletter variant with email input
<CallToAction 
  variant="newsletter"
  showEmailInput={true}
/>

// Explore variant
<CallToAction variant="explore" />

// Contact variant
<CallToAction variant="contact" />
```

### Custom Content

```tsx
<CallToAction
  variant="default"
  title="Custom Title"
  description="Custom description text"
  primaryButton={{
    text: "Custom Button",
    href: "/custom-path"
  }}
  secondaryButton={{
    text: "Learn More",
    href: "/about"
  }}
/>
```

### Newsletter with Custom Email Settings

```tsx
<CallToAction
  variant="newsletter"
  showEmailInput={true}
  emailPlaceholder="Enter your email address"
  emailButtonText="Join Newsletter"
/>
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'default' \| 'newsletter' \| 'explore' \| 'contact'` | `'default'` | The variant to display |
| `title` | `string` | - | Custom title (overrides default) |
| `description` | `string` | - | Custom description (overrides default) |
| `primaryButton` | `object` | - | Primary button configuration |
| `secondaryButton` | `object` | - | Secondary button configuration |
| `showEmailInput` | `boolean` | `false` | Show email input field |
| `emailPlaceholder` | `string` | - | Custom email placeholder |
| `emailButtonText` | `string` | - | Custom email button text |
| `className` | `string` | `''` | Additional CSS classes |

### Button Configuration

```tsx
{
  text: string;
  href?: string;    // For Link components
  onClick?: () => void;  // For button components
}
```

## Variants

### Default
- Title: "Join the Movement"
- Primary: "Get Started" → `/forests`
- Secondary: "Learn More" → `/about`

### Newsletter
- Title: "Stay Updated"
- Includes email input field
- Shows subscriber statistics
- Primary: "Subscribe"

### Explore
- Title: "Explore More"
- Primary: "Browse Forests" → `/forests`
- Secondary: "View Projects" → `/projects`

### Contact
- Title: "Get Involved"
- Primary: "Contact Us" → `/contact`
- Secondary: "Learn More" → `/about`

## Design Features

- **Gradient Background**: Emerald to teal gradient matching the platform
- **Background Pattern**: Subtle geometric pattern for visual interest
- **Decorative Elements**: Floating circles for depth
- **Typography**: Uses platform fonts (Whyte Inktrap, Format Grotesk)
- **Hover Effects**: Smooth transitions and transforms
- **Responsive**: Adapts to different screen sizes
- **Accessibility**: Proper contrast and focus states

## Internationalization

All text content is internationalized using react-i18next. Translation keys are under the `cta` namespace:

```json
{
  "cta": {
    "badge": "Take Action",
    "newsletter": {
      "title": "Stay Updated",
      "description": "...",
      "subscribe": "Subscribe"
    },
    // ... more keys
  }
}
```
