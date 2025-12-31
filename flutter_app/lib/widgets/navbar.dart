import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../app_state.dart';

class Navbar extends StatelessWidget {
  const Navbar({super.key});

  @override
  Widget build(BuildContext context) {
    final appState = Provider.of<AppState>(context);

    return Container(
      height: 56.0,
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          colors: [Colors.blue, Colors.teal],
          begin: Alignment.centerLeft,
          end: Alignment.centerRight,
        ),
      ),
      child: Row(
        children: [
          const Padding(
            padding: EdgeInsets.symmetric(horizontal: 16.0),
            child: Text(
              'Student Hub',
              style: TextStyle(
                color: Colors.white,
                fontSize: 20,
                fontWeight: FontWeight.bold,
              ),
            ),
          ),
          Expanded(
            child: Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                TextButton(
                  onPressed: () => appState.setActiveSection('dashboard'),
                  child: Text(
                    'Dashboard',
                    style: TextStyle(
                      color: appState.activeSection == 'dashboard' ? Colors.white : Colors.white70,
                    ),
                  ),
                ),
                TextButton(
                  onPressed: () => appState.setActiveSection('student-support'),
                  child: Text(
                    'Student Support',
                    style: TextStyle(
                      color: appState.activeSection == 'student-support' ? Colors.white : Colors.white70,
                    ),
                  ),
                ),
                TextButton(
                  onPressed: () => appState.setActiveSection('blood-donor-registration'),
                  child: Text(
                    'Blood Donors',
                    style: TextStyle(
                      color: appState.activeSection == 'blood-donor-registration' ? Colors.white : Colors.white70,
                    ),
                  ),
                ),
                TextButton(
                  onPressed: () => appState.setActiveSection('emergency-requests'),
                  child: Text(
                    'Emergency',
                    style: TextStyle(
                      color: appState.activeSection == 'emergency-requests' ? Colors.white : Colors.white70,
                    ),
                  ),
                ),
                TextButton(
                  onPressed: () => appState.setActiveSection('housing-rentals'),
                  child: Text(
                    'Housing & Rentals',
                    style: TextStyle(
                      color: appState.activeSection == 'housing-rentals' ? Colors.white : Colors.white70,
                    ),
                  ),
                ),
              ],
            ),
          ),
          Row(
            children: [
              ElevatedButton(
                onPressed: () => appState.addEmergencyRequest('Panic button triggered!'),
                style: ElevatedButton.styleFrom(backgroundColor: Colors.red),
                child: const Text('Panic Button'),
              ),
              const SizedBox(width: 8),
              ElevatedButton(
                onPressed: () => appState.toggleChatbot(),
                style: ElevatedButton.styleFrom(backgroundColor: Colors.blueAccent),
                child: const Text('AI Chatbot'),
              ),
              const SizedBox(width: 16),
            ],
          ),
        ],
      ),
    );
  }
}