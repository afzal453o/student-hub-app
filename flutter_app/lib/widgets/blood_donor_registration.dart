import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../app_state.dart';

class BloodDonorRegistration extends StatefulWidget {
  const BloodDonorRegistration({super.key});

  @override
  State<BloodDonorRegistration> createState() => _BloodDonorRegistrationState();
}

class _BloodDonorRegistrationState extends State<BloodDonorRegistration> {
  final _formKey = GlobalKey<FormState>();
  String _name = '';
  String _bloodType = '';
  String _contact = '';
  String _lastDonationDate = '';
  String _formMessage = '';

  final List<String> bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  void _submitForm() {
    if (_formKey.currentState!.validate()) {
      final appState = Provider.of<AppState>(context, listen: false);
      final donor = Donor(
        id: DateTime.now().toString(),
        name: _name,
        bloodType: _bloodType,
        contact: _contact,
        lastDonationDate: _lastDonationDate.isEmpty ? null : _lastDonationDate,
      );
      appState.addDonor(donor);
      setState(() {
        _name = '';
        _bloodType = '';
        _contact = '';
        _lastDonationDate = '';
        _formMessage = 'Thank you for registering to be a blood donor!';
      });
      Future.delayed(const Duration(seconds: 3), () {
        setState(() {
          _formMessage = '';
        });
      });
    } else {
      setState(() {
        _formMessage = 'Please fill in all required fields.';
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    final appState = Provider.of<AppState>(context);

    return Padding(
      padding: const EdgeInsets.all(16.0),
      child: SingleChildScrollView(
        child: Column(
          children: [
            const Text(
              'Blood Donor Services',
              style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold),
              textAlign: TextAlign.center,
            ),
            const SizedBox(height: 20),
            Card(
              elevation: 4,
              child: Padding(
                padding: const EdgeInsets.all(16.0),
                child: Form(
                  key: _formKey,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      const Text(
                        'Register as a Donor',
                        style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
                      ),
                      const SizedBox(height: 16),
                      TextFormField(
                        decoration: const InputDecoration(
                          labelText: 'Full Name',
                          border: OutlineInputBorder(),
                        ),
                        validator: (value) {
                          if (value == null || value.isEmpty) {
                            return 'Please enter your name';
                          }
                          return null;
                        },
                        onChanged: (value) => _name = value,
                      ),
                      const SizedBox(height: 16),
                      DropdownButtonFormField<String>(
                        decoration: const InputDecoration(
                          labelText: 'Blood Type',
                          border: OutlineInputBorder(),
                        ),
                        value: _bloodType.isEmpty ? null : _bloodType,
                        items: bloodTypes.map((type) {
                          return DropdownMenuItem(
                            value: type,
                            child: Text(type),
                          );
                        }).toList(),
                        validator: (value) {
                          if (value == null || value.isEmpty) {
                            return 'Please select your blood type';
                          }
                          return null;
                        },
                        onChanged: (value) => setState(() => _bloodType = value!),
                      ),
                      const SizedBox(height: 16),
                      TextFormField(
                        decoration: const InputDecoration(
                          labelText: 'Contact',
                          border: OutlineInputBorder(),
                        ),
                        validator: (value) {
                          if (value == null || value.isEmpty) {
                            return 'Please enter your contact';
                          }
                          return null;
                        },
                        onChanged: (value) => _contact = value,
                      ),
                      const SizedBox(height: 16),
                      TextFormField(
                        decoration: const InputDecoration(
                          labelText: 'Last Donation Date (optional)',
                          border: OutlineInputBorder(),
                        ),
                        onChanged: (value) => _lastDonationDate = value,
                      ),
                      const SizedBox(height: 16),
                      ElevatedButton(
                        onPressed: _submitForm,
                        child: const Text('Register'),
                      ),
                      if (_formMessage.isNotEmpty)
                        Padding(
                          padding: const EdgeInsets.only(top: 16.0),
                          child: Text(
                            _formMessage,
                            style: TextStyle(
                              color: _formMessage.contains('Thank you') ? Colors.green : Colors.red,
                            ),
                          ),
                        ),
                    ],
                  ),
                ),
              ),
            ),
            const SizedBox(height: 20),
            const Text(
              'Registered Donors',
              style: TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
            ),
            const SizedBox(height: 10),
            ListView.builder(
              shrinkWrap: true,
              physics: const NeverScrollableScrollPhysics(),
              itemCount: appState.donors.length,
              itemBuilder: (context, index) {
                final donor = appState.donors[index];
                return Card(
                  child: ListTile(
                    title: Text(donor.name),
                    subtitle: Text('${donor.bloodType} - ${donor.contact}'),
                    trailing: donor.lastDonationDate != null ? Text(donor.lastDonationDate!) : null,
                  ),
                );
              },
            ),
          ],
        ),
      ),
    );
  }
}