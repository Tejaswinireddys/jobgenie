# JobGenie Frontend

A modern, responsive web application built with Next.js, TypeScript, and Tailwind CSS for the JobGenie automated job search platform.

## 🚀 Features

### Modern UI/UX
- **Professional Design**: Clean, modern interface with a professional color scheme
- **Responsive Layout**: Fully responsive design that works on all devices
- **High Performance**: Optimized loading speeds with Next.js and modern web practices
- **Accessibility**: WCAG-compliant components with proper ARIA labels

### Core Functionality
- **Dashboard**: Comprehensive analytics and job search overview
- **Job Search**: AI-powered job matching with advanced filtering
- **Application Management**: Track applications through the entire lifecycle
- **Resume Builder**: AI-powered resume generation and optimization
- **Analytics**: Detailed insights and market intelligence
- **Real-time Notifications**: Email, SMS, and in-app notifications

### Technical Features
- **SEO Optimized**: Meta tags, structured data, and performance optimization
- **Security**: XSS protection, CSRF tokens, and secure authentication
- **Performance**: Code splitting, lazy loading, and optimized assets
- **TypeScript**: Full type safety throughout the application
- **Testing**: Comprehensive test coverage with Jest and Testing Library

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Headless UI](https://headlessui.dev/)
- **Icons**: [Heroicons](https://heroicons.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Forms**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **State Management**: [TanStack Query](https://tanstack.com/query)
- **Charts**: [Recharts](https://recharts.org/)
- **HTTP Client**: [Axios](https://axios-http.com/)

## 📦 Installation

1. **Install dependencies**:
```bash
cd frontend
npm install
```

2. **Environment setup**:
```bash
cp .env.example .env.local
```

Configure your environment variables:
```env
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_APP_URL=http://localhost:3001
```

3. **Run development server**:
```bash
npm run dev
```

The application will be available at `http://localhost:3001`

## 🏗️ Project Structure

```
frontend/
├── public/                 # Static assets
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── layout/       # Layout components (Navbar, Footer, Sidebar)
│   │   └── ui/           # Basic UI components
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utility libraries and API client
│   ├── pages/            # Next.js pages
│   │   ├── auth/         # Authentication pages
│   │   ├── dashboard/    # Dashboard pages
│   │   ├── jobs/         # Job search pages
│   │   ├── applications/ # Application management
│   │   ├── resumes/      # Resume builder
│   │   └── settings/     # User settings
│   ├── styles/           # Global styles and Tailwind config
│   └── types/            # TypeScript type definitions
├── next.config.js        # Next.js configuration
├── tailwind.config.js    # Tailwind CSS configuration
└── tsconfig.json         # TypeScript configuration
```

## 🎨 Design System

### Color Palette
- **Primary**: Blue (#0ea5e9) - Professional, trustworthy
- **Secondary**: Gray (#64748b) - Clean, modern
- **Accent**: Orange (#f37a0d) - Attention, CTAs
- **Success**: Green (#22c55e) - Positive actions
- **Warning**: Yellow (#f59e0b) - Important notices
- **Error**: Red (#ef4444) - Errors, destructive actions

### Typography
- **Font**: Inter (Primary), JetBrains Mono (Code)
- **Scale**: Modular scale with proper line heights
- **Weights**: 300-900 available

### Components
- **Cards**: Consistent shadow and border radius
- **Buttons**: Multiple variants with hover states
- **Forms**: Consistent styling with validation states
- **Navigation**: Responsive with mobile-first approach

## 🔐 Authentication

The app uses JWT-based authentication with:
- Secure token storage in HTTP-only cookies
- Automatic token refresh
- Route protection for authenticated pages
- Social login integration (Google, LinkedIn)

## 📱 Responsive Design

- **Mobile First**: Designed for mobile, enhanced for desktop
- **Breakpoints**: 
  - `sm`: 640px
  - `md`: 768px  
  - `lg`: 1024px
  - `xl`: 1280px
  - `2xl`: 1536px

## ⚡ Performance

### Optimization Features
- **Code Splitting**: Automatic route-based splitting
- **Image Optimization**: Next.js Image component
- **Font Loading**: Optimized web font loading
- **Bundle Analysis**: Webpack bundle analyzer integration
- **Caching**: Aggressive caching strategies

### Performance Metrics
- **Lighthouse Score**: 95+ (Performance, Accessibility, Best Practices, SEO)
- **Core Web Vitals**: All metrics in green
- **Bundle Size**: < 250kb gzipped

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run specific test suites
npm run test:unit
npm run test:integration
npm run test:e2e
```

## 📈 SEO & Analytics

### SEO Features
- **Meta Tags**: Dynamic meta titles and descriptions
- **Open Graph**: Social sharing optimization
- **Structured Data**: JSON-LD for rich snippets
- **Sitemap**: Automatically generated
- **Robots.txt**: Search engine guidelines

### Analytics Integration
- **Google Analytics**: User behavior tracking
- **Performance Monitoring**: Core Web Vitals
- **Error Tracking**: Sentry integration
- **A/B Testing**: Feature flag support

## 🚀 Deployment

### Build for Production
```bash
npm run build
npm start
```

### Environment Variables
Required for production:
```env
NEXT_PUBLIC_API_URL=https://api.jobgenie.com
NEXT_PUBLIC_APP_URL=https://jobgenie.com
NEXT_PUBLIC_GA_TRACKING_ID=GA_MEASUREMENT_ID
```

### Docker Deployment
```bash
docker build -t jobgenie-frontend .
docker run -p 3001:3001 jobgenie-frontend
```

## 🔧 Development

### Code Style
- **ESLint**: Enforced code standards
- **Prettier**: Automatic code formatting
- **Husky**: Pre-commit hooks
- **TypeScript**: Strict type checking

### Component Development
```typescript
// Example component structure
import { ComponentProps } from '@/types';
import { motion } from 'framer-motion';
import clsx from 'clsx';

interface ButtonProps extends ComponentProps {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}

export default function Button({ 
  children, 
  variant = 'primary',
  size = 'md',
  className,
  ...props 
}: ButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={clsx(
        'btn',
        `btn-${variant}`,
        `btn-${size}`,
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
```

## 📚 API Integration

The frontend communicates with the backend through a centralized API client:

```typescript
// Example API usage
import api from '@/lib/api';
import { useQuery } from '@tanstack/react-query';

function useJobs(filters: JobFilters) {
  return useQuery({
    queryKey: ['jobs', filters],
    queryFn: () => api.searchJobs(filters),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}
```

## 🎯 Key Features

### Dashboard
- Real-time job search analytics
- Application progress tracking
- AI match suggestions
- Quick action buttons

### Job Search
- Advanced filtering options
- AI-powered job matching
- One-click applications
- Job saving and sharing

### Application Management
- Full lifecycle tracking
- Interview scheduling
- Status updates and notes
- Bulk operations (Premium)

### Resume Builder
- AI-powered customization
- ATS optimization
- Multiple templates
- Real-time preview

## 🔮 Future Enhancements

- **Mobile App**: React Native companion app
- **AI Chat**: Career guidance chatbot
- **Video Interviews**: Integrated video calling
- **Skills Assessment**: Automated skill testing
- **Salary Negotiation**: AI-powered negotiation tips
- **Company Reviews**: Integrated company insights

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

Built with ❤️ by the JobGenie Team