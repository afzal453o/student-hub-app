import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../app_state.dart';

class Dashboard extends StatelessWidget {
  const Dashboard({super.key});

  @override
  Widget build(BuildContext context) {
    final appState = Provider.of<AppState>(context, listen: false);

    final dashboardItems = [
      {
        'title': 'Academic Help',
        'description': 'Access contacts for academic departments, faculty, and admission inquiries.',
        'section': 'student-support',
      },
      {
        'title': 'Counseling Services',
        'description': 'Find support for mental health and personal well-being.',
        'section': 'student-support',
      },
      {
        'title': 'Blood Donor Registration',
        'description': 'Register to be a lifesaver for the community.',
        'section': 'blood-donor-registration',
      },
      {
        'title': 'Emergency Requests',
        'description': 'View and manage critical alerts and help requests.',
        'section': 'emergency-requests',
      },
      {
        'title': 'Housing Listings',
        'description': 'Browse available properties for rent near campus.',
        'section': 'housing-rentals',
      },
      {
        'title': 'AI Student Assistant',
        'description': 'Get instant answers and support from our AI chatbot.',
        'action': () => appState.toggleChatbot(),
      },
    ];

    return Padding(
      padding: const EdgeInsets.all(16.0),
      child: Column(
        children: [
          const Text(
            'Welcome to Your Student Hub!',
            style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold),
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 10),
          const Text(
            'Your comprehensive platform for academic support, community engagement, and essential services. Explore the features below to make your student life easier and more connected.',
            style: TextStyle(fontSize: 16),
            textAlign: TextAlign.center,
          ),
          const SizedBox(height: 20),
          Expanded(
            child: GridView.builder(
              gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                crossAxisCount: 2,
                crossAxisSpacing: 10,
                mainAxisSpacing: 10,
                childAspectRatio: 1.2,
              ),
              itemCount: dashboardItems.length,
              itemBuilder: (context, index) {
                final item = dashboardItems[index];
                return Card(
                  elevation: 4,
                  child: Padding(
                    padding: const EdgeInsets.all(16.0),
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      children: [
                        Column(
                          children: [
                            Text(
                              item['title'] as String,
                              style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold),
                            ),
                            const SizedBox(height: 8),
                            Text(
                              item['description'] as String,
                              style: const TextStyle(fontSize: 14),
                            ),
                          ],
                        ),
                        ElevatedButton(
                          onPressed: item['section'] != null
                              ? () => appState.setActiveSection(item['section'] as String)
                              : item['action'] as VoidCallback,
                          child: Text('Go to ${item['title']}'),
                        ),
                      ],
                    ),
                  ),
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}