import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'app_state.dart';
import 'widgets/navbar.dart';
import 'widgets/dashboard.dart';
import 'widgets/student_support_hub.dart';
import 'widgets/blood_donor_registration.dart';
import 'widgets/emergency_request_feed.dart';
import 'widgets/housing_and_rentals.dart';
import 'widgets/ai_chatbot.dart';

void main() {
  runApp(
    ChangeNotifierProvider(
      create: (context) => AppState(),
      child: const MyApp(),
    ),
  );
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Student Support Platform',
      theme: ThemeData(
        primarySwatch: Colors.blue,
        visualDensity: VisualDensity.adaptivePlatformDensity,
      ),
      home: const HomePage(),
    );
  }
}

class HomePage extends StatelessWidget {
  const HomePage({super.key});

  @override
  Widget build(BuildContext context) {
    final appState = Provider.of<AppState>(context);

    Widget currentSection;
    switch (appState.activeSection) {
      case 'dashboard':
        currentSection = const Dashboard();
        break;
      case 'student-support':
        currentSection = const StudentSupportHub();
        break;
      case 'blood-donor-registration':
        currentSection = const BloodDonorRegistration();
        break;
      case 'emergency-requests':
        currentSection = const EmergencyRequestFeed();
        break;
      case 'housing-rentals':
        currentSection = const HousingAndRentals();
        break;
      default:
        currentSection = const Dashboard();
    }

    return Scaffold(
      appBar: const PreferredSize(
        preferredSize: Size.fromHeight(kToolbarHeight),
        child: Navbar(),
      ),
      body: Stack(
        children: [
          Padding(
            padding: const EdgeInsets.only(top: 20.0),
            child: currentSection,
          ),
          if (appState.isChatbotOpen)
            const AIChatbot(),
        ],
      ),
    );
  }
}