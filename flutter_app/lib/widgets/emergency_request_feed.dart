import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../app_state.dart';

class EmergencyRequestFeed extends StatelessWidget {
  const EmergencyRequestFeed({super.key});

  @override
  Widget build(BuildContext context) {
    final appState = Provider.of<AppState>(context);

    return ListView.builder(
      itemCount: appState.emergencyRequests.length,
      itemBuilder: (context, index) {
        return ListTile(
          title: Text(appState.emergencyRequests[index]),
        );
      },
    );
  }
}