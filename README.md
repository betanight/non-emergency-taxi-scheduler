# NE Taxi Healthcare - Non-Emergency Transportation System

A comprehensive, business-ready non-emergency taxi system designed specifically for healthcare facilities. This system allows hospital staff to schedule patient transportation with built-in calendar management, comprehensive logging, and real-time status tracking.

## 🚀 Features

### Core Functionality
- **Built-in Calendar System**: Schedule and view transportation requests with an intuitive calendar interface
- **Trip Management**: Create, approve, track, and complete transportation requests
- **Time Management**: Set departure times and expected return time ranges for each trip
- **Status Tracking**: Real-time status updates (pending, approved, in-progress, completed, cancelled)
- **Special Needs Support**: Accommodate patients with mobility issues, wheelchair requirements, etc.

### Business Features
- **Comprehensive Logging**: All trip data is logged for future analysis and compliance
- **User Authentication**: Secure login system with role-based access control
- **Responsive Design**: Modern, accessible interface that works on all devices
- **Real-time Updates**: Live status updates and notifications
- **Search & Filtering**: Advanced search and filtering capabilities for trip management

### Technical Features
- **Firebase Integration**: Secure backend with Firestore database and authentication
- **TypeScript**: Full type safety and modern JavaScript features
- **React 18**: Latest React features with hooks and modern patterns
- **Tailwind CSS**: Utility-first CSS framework for rapid development
- **Responsive Design**: Mobile-first approach with healthcare-grade accessibility

## 🏗️ Architecture

```
src/
├── components/          # Reusable UI components
├── contexts/           # React contexts (Auth, etc.)
├── pages/             # Main application pages
├── types/             # TypeScript type definitions
├── firebase/          # Firebase configuration and services
└── utils/             # Utility functions and helpers
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn
- Firebase project (for production)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd NE_taxi
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Firebase** (for production)
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication and Firestore
   - Copy your Firebase config to environment variables

4. **Environment Configuration**
   Create a `.env` file in the root directory:
   ```env
   REACT_APP_FIREBASE_API_KEY=your_api_key
   REACT_APP_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   REACT_APP_FIREBASE_PROJECT_ID=your_project_id
   REACT_APP_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   REACT_APP_FIREBASE_MESSAGING_SENDER_ID=123456789
   REACT_APP_FIREBASE_APP_ID=your_app_id
   ```

5. **Start development server**
   ```bash
   npm start
   ```

6. **Build for production**
   ```bash
   npm run build
   ```

## 📱 Usage

### For Healthcare Staff
1. **Login** with your hospital credentials
2. **Dashboard** - View overview of all transportation requests
3. **Calendar** - Schedule and view trips on the built-in calendar
4. **Trip Requests** - Manage individual transportation requests

### Creating a Trip Request
1. Navigate to Trip Requests
2. Click "New Request"
3. Fill in patient details, destination, and timing
4. Set departure time and expected return time range
5. Add special needs or notes as required
6. Submit for approval

### Managing Trips
- **Pending**: Review and approve/cancel requests
- **Approved**: Assign drivers and start trips
- **In Progress**: Track active transportation
- **Completed**: Mark trips as finished
- **Cancelled**: Handle cancelled requests

## 🔧 Configuration

### Firebase Setup
1. Create a new Firebase project
2. Enable Authentication (Email/Password)
3. Create Firestore database
4. Set up security rules for your data
5. Add your web app to the project

### Customization
- Modify colors in `tailwind.config.js`
- Update types in `src/types/index.ts`
- Customize components in `src/components/`
- Add new pages in `src/pages/`

## 📊 Data Structure

### Trip Request Schema
```typescript
interface TripRequest {
  id: string;
  patientId: string;
  patientName: string;
  hospitalId: string;
  destination: string;
  destinationAddress: string;
  departureTime: Date;
  expectedReturnTime: Date;
  returnTimeRange: {
    start: Date;
    end: Date;
  };
  status: 'pending' | 'approved' | 'in-progress' | 'completed' | 'cancelled';
  specialNeeds: string[];
  notes: string;
  createdAt: Date;
  updatedAt: Date;
  assignedDriver?: string;
  actualDepartureTime?: Date;
  actualReturnTime?: Date;
}
```

## 🚨 Security & Compliance

- **HIPAA Compliant**: Designed with healthcare data privacy in mind
- **Role-based Access**: Different permission levels for staff, admins, and drivers
- **Audit Logging**: Complete trail of all actions for compliance
- **Data Encryption**: Secure data transmission and storage
- **Session Management**: Secure authentication and session handling

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run tests in watch mode
npm test -- --watch
```

## 📦 Deployment

### Firebase Hosting
```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase
firebase init hosting

# Build and deploy
npm run build
firebase deploy
```

### Other Platforms
- **Vercel**: Connect your GitHub repository
- **Netlify**: Drag and drop your build folder
- **AWS S3**: Upload build files to S3 bucket
- **Azure Static Web Apps**: Deploy via GitHub Actions

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the GitHub repository
- Contact the development team
- Check the documentation

## 🔮 Roadmap

- [ ] Driver mobile app
- [ ] Real-time GPS tracking
- [ ] Automated scheduling algorithms
- [ ] Integration with hospital systems
- [ ] Advanced analytics dashboard
- [ ] Multi-language support
- [ ] SMS/Email notifications
- [ ] Payment processing integration

---

**Built with ❤️ for healthcare professionals**
