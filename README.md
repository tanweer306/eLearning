# EduAI - AI-Powered Educational Platform

A modern, responsive web application for AI-powered education where students and teachers can upload books, generate quizzes, get AI answers, and receive automated grading.

## 🎯 Features

### For Students
- **Smart Book Upload**: Upload PDFs, DOCX, EPUB files with instant AI processing
- **AI Q&A Assistant**: Ask questions and get instant answers with source citations
- **Interactive Quizzes**: Take auto-generated quizzes from any topic
- **Performance Analytics**: Track progress with detailed visual reports
- **Study Tools**: Generate summaries, flashcards, and mind maps
- **Progress Tracking**: Monitor performance trends and identify weak areas

### For Teachers
- **Class Management**: Manage multiple classes and student groups
- **Quiz Creation**: Auto-generate quizzes from uploaded materials
- **Smart Grading**: Automated grading with AI assistance
- **Analytics & Reports**: Detailed class performance insights
- **Question Paper Generator**: Create custom exam papers
- **Student Monitoring**: Track individual and class progress

## 🛠️ Technology Stack

- **Framework**: Next.js 15 (React 19)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Package Manager**: Bun

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx                    # Landing page
│   ├── layout.tsx                  # Root layout
│   ├── globals.css                 # Global styles
│   ├── login/                      # Login page
│   ├── register/                   # Registration page
│   ├── dashboard/                  # Student dashboard
│   ├── library/                    # Book library
│   ├── quiz/[id]/                  # Quiz taking interface
│   ├── results/                    # Quiz results & analytics
│   └── teacher/
│       └── dashboard/              # Teacher dashboard
├── components/
│   ├── ui/                         # Reusable UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   └── badge.tsx
│   └── layout/                     # Layout components
│       ├── header.tsx              # Top navigation
│       └── sidebar.tsx             # Side navigation
└── lib/
    └── utils.ts                    # Utility functions
```

## 🎨 Design System

### Color Palette
- **Primary**: Blue/Purple gradient (trust, intelligence)
  - Primary-500: `#0ea5e9`
  - Primary-600: `#0284c7`
  - Primary-700: `#0369a1`

- **Secondary**: Green (success, growth)
  - Secondary-500: `#22c55e`
  - Secondary-600: `#16a34a`

- **Accent**: Orange (energy, engagement)
  - Accent-500: `#f97316`
  - Accent-600: `#ea580c`

### Typography
- **Display**: Poppins (headings, brand)
- **Body**: Inter (body text, UI)

### Components
- **Cards**: Rounded corners, subtle shadows, hover effects
- **Buttons**: Multiple variants (primary, secondary, outline, ghost)
- **Badges**: Subject tags, status indicators
- **Inputs**: Focus states with primary color ring

## 🚀 Getting Started

### Prerequisites
- Bun (latest version)
- Node.js 18+

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd eduai
```

2. Install dependencies
```bash
bun install
```

3. Run the development server
```bash
bun run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
bun run build
bun run start
```

## 📄 Pages Overview

### Public Pages
- **Landing Page** (`/`): Hero section, features, pricing, testimonials
- **Login** (`/login`): Email/password authentication with social login
- **Register** (`/register`): User type selection and account creation

### Student Portal
- **Dashboard** (`/dashboard`): Overview, stats, recent activity
- **Library** (`/library`): Browse and manage uploaded books
- **Quizzes** (`/quizzes`): Available quizzes and assignments
- **Quiz Taking** (`/quiz/[id]`): Interactive quiz interface
- **Results** (`/results`): Performance analytics and history
- **Study Tools** (`/study-tools`): AI-generated study aids
- **Analytics** (`/analytics`): Detailed performance insights

### Teacher Portal
- **Teacher Dashboard** (`/teacher/dashboard`): Class overview, pending grading
- **Create Quiz** (`/create-quiz`): AI-powered quiz generation
- **My Quizzes** (`/my-quizzes`): Manage created quizzes
- **Classes** (`/classes`): Class management
- **Grading** (`/grading`): Review and grade submissions
- **Reports** (`/reports`): Class analytics and exports

## 🎨 Key UI Components

### Button
```tsx
<Button variant="primary" size="lg">
  Get Started
</Button>
```

### Card
```tsx
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>
    Content here
  </CardContent>
</Card>
```

### Badge
```tsx
<Badge variant="primary">Mathematics</Badge>
```

### Input
```tsx
<Input type="email" placeholder="Enter email" />
```

## 🔄 State Management

Currently using React hooks (useState, useEffect). For future scaling:
- Consider Redux Toolkit or Zustand
- React Query for server state management

## 🎯 Future Enhancements

### Phase 1 (MVP)
- [x] Landing page
- [x] Authentication pages
- [x] Student dashboard
- [x] Library management
- [x] Quiz taking interface
- [x] Results & analytics
- [x] Teacher dashboard

### Phase 2
- [ ] Backend API integration
- [ ] Real AI Q&A functionality
- [ ] Auto quiz generation
- [ ] File upload & processing
- [ ] User authentication
- [ ] Database integration

### Phase 3
- [ ] Real-time collaboration
- [ ] Video lectures integration
- [ ] Mobile app (React Native)
- [ ] Advanced analytics
- [ ] Gamification features
- [ ] Parent portal

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: < 768px (bottom navigation, single column)
- **Tablet**: 768px - 1024px (adapted sidebar, two columns)
- **Desktop**: > 1024px (full layout with sidebar)

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation support
- Focus indicators
- Screen reader friendly
- High contrast mode support

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is licensed under the MIT License.

## 👥 Team

Built with ❤️ for the future of education.

---

**Note**: This is a frontend implementation. Backend API integration and AI functionality are pending implementation.
