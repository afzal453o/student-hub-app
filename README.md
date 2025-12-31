# Student Support Hub

A comprehensive multi-platform application designed to support students with essential services including emergency assistance, housing, blood donation, and AI-powered chat support.

## Features

- **AI Chatbot**: Intelligent conversational assistant for student queries and support
- **Emergency Request Feed**: Real-time emergency reporting and response system
- **Blood Donor Registration**: Platform for blood donation coordination
- **Housing and Rentals**: Student housing and rental information
- **Dashboard**: Centralized view of all student services and information
- **Cross-Platform Support**: Available as both web application (React) and mobile app (Flutter)

## Tech Stack

### Web Application (React/TypeScript)
- **Frontend**: React 18, TypeScript
- **Build Tool**: Vite
- **Styling**: CSS Modules
- **State Management**: React Context
- **AI Integration**: Google Gemini API

### Mobile Application (Flutter)
- **Framework**: Flutter
- **Language**: Dart
- **Platform Support**: iOS, Android, Web, Desktop

## Prerequisites

- Node.js (v16 or higher)
- Flutter SDK (for mobile app development)
- Git
- Google Gemini API Key

## Installation & Setup

### Web Application Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/afzal453o/student-hub-app.git
   cd student-hub-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   - Create a `.env.local` file in the root directory
   - Add your Gemini API key:
     ```
     GEMINI_API_KEY=your_api_key_here
     ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

### Mobile Application Setup

1. **Navigate to Flutter app directory**
   ```bash
   cd flutter_app
   ```

2. **Install Flutter dependencies**
   ```bash
   flutter pub get
   ```

3. **Run on connected device/emulator**
   ```bash
   flutter run
   ```

4. **Build for specific platform**
   ```bash
   # Android APK
   flutter build apk

   # iOS (on macOS)
   flutter build ios

   # Web
   flutter build web
   ```

## Project Structure

```
student-hub-app/
├── components/                 # React components
│   ├── AIChatbot.tsx
│   ├── BloodDonorRegistration.tsx
│   ├── Dashboard.tsx
│   ├── EmergencyRequestFeed.tsx
│   ├── HousingAndRentals.tsx
│   ├── Navbar.tsx
│   ├── StudentSupportHub.tsx
│   └── common/                 # Shared UI components
├── context/                    # React context for state management
├── services/                   # API services (Gemini integration)
├── flutter_app/               # Flutter mobile application
│   ├── lib/
│   │   ├── main.dart
│   │   ├── app_state.dart
│   │   ├── gemini_service.dart
│   │   └── widgets/           # Flutter widgets
│   ├── android/               # Android specific files
│   ├── ios/                   # iOS specific files
│   └── web/                   # Web build files
├── public/                    # Static assets
├── package.json               # Node.js dependencies
├── tsconfig.json              # TypeScript configuration
├── vite.config.ts             # Vite build configuration
└── README.md
```

## Usage

### Web Application
- Access the application at `http://localhost:5173` after running `npm run dev`
- Navigate through different sections using the navbar
- Use the AI chatbot for instant support
- Register for blood donation or view housing options

### Mobile Application
- Run `flutter run` to launch on your device
- All features are accessible through the mobile interface
- Optimized for touch interactions and mobile performance

## API Integration

The application integrates with Google's Gemini AI for the chatbot functionality. Ensure you have a valid API key configured in your environment variables.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support, please open an issue in the GitHub repository or contact the development team.

## Acknowledgments

- Google Gemini for AI capabilities
- Flutter team for the amazing cross-platform framework
- React community for the robust web framework
